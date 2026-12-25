/**
 * Nine-way gaze character. Plain TypeScript, no libraries.
 *
 * Nine pre-aligned frames of the same pose (body and shoulders identical, only head, eyes and the
 * resting hand change). The cursor direction picks one of nine looks; a spring moves a blend
 * position between them, so she turns with a soft, slightly springy ease and never jumps.
 *   - cursor near her face, or idle for a while  -> looks at the viewer (centre frame)
 *   - cursor leaves the page                      -> slowly turns back to the viewer
 *   - now and then, a tiny glance to a side       -> she never looks frozen
 */
export const FRAMES = ['ul', 'u', 'ur', 'l', 'c', 'r', 'dl', 'd', 'dr'] as const; // row by row
type Look = { x: -1 | 0 | 1; y: -1 | 0 | 1 };

const DEAD_ZONE = 70; // px around her face where she simply looks at you
const IDLE_AFTER_MS = 2400; // cursor stopped this long -> back to the viewer
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export class GazeCharacter {
  private readonly imgs: HTMLImageElement[];
  private px = 0; // blend position, -1..1 (left..right)
  private py = 0; // -1..1 (up..down)
  private vx = 0;
  private vy = 0;
  private tx = 0; // target
  private ty = 0;
  private soft = false; // slower spring while returning to the viewer
  private raf = 0;
  private last = 0;
  private visible = true;
  private idleTimer: ReturnType<typeof setTimeout> | null = null;
  private glanceTimer: ReturnType<typeof setTimeout> | null = null;
  private holdTimer: ReturnType<typeof setTimeout> | null = null;
  private io: IntersectionObserver | null = null;
  private readonly off: Array<() => void> = [];
  private destroyed = false;

  constructor(private readonly root: HTMLElement, private readonly reduced: boolean) {
    this.imgs = FRAMES.map((f) => root.querySelector(`[data-f="${f}"]`) as HTMLImageElement);
    this.render();
    if (reduced) return; // a calm still picture
    const on = <K extends keyof DocumentEventMap>(t: K, fn: (e: DocumentEventMap[K]) => void) => {
      document.addEventListener(t, fn as EventListener, { passive: true, capture: true }); // capture: nothing on the page can swallow it
      this.off.push(() => document.removeEventListener(t, fn as EventListener, { capture: true }));
    };
    on('pointermove', (e) => this.onPointer(e as PointerEvent));
    on('pointerdown', (e) => this.onPointer(e as PointerEvent));
    on('pointerup', (e) => {
      if ((e as PointerEvent).pointerType === 'touch') this.goIdle();
    });
    // the cursor left the browser window (mouseleave on the root only fires for that)
    const leave = () => this.goIdle();
    document.documentElement.addEventListener('mouseleave', leave);
    this.off.push(() => document.documentElement.removeEventListener('mouseleave', leave));
    on('visibilitychange', () => {
      if (document.hidden) this.stop();
      else this.kick();
    });
    this.io = new IntersectionObserver((en) => {
      this.visible = en.some((x) => x.isIntersecting);
      this.visible ? this.kick() : this.stop();
    });
    this.io.observe(root);
    this.scheduleGlance();
  }

  // ------------------------------------------------------------------ input

  private onPointer(e: PointerEvent): void {
    if (!this.visible) return;
    const r = this.root.getBoundingClientRect();
    // the middle of her face (about half way across, a quarter of the way down the picture)
    const fx = r.left + r.width * 0.5;
    const fy = r.top + r.height * 0.27;
    const dx = e.clientX - fx;
    const dy = e.clientY - fy;
    const look = this.lookFor(dx, dy);
    this.soft = false;
    this.setTarget(look);
    this.clearGlance();
    this.armIdle();
  }

  /** Eight 45 degree sectors around her face, plus the middle. */
  private lookFor(dx: number, dy: number): Look {
    if (Math.hypot(dx, dy) < DEAD_ZONE) return { x: 0, y: 0 };
    const a = Math.atan2(dy, dx) * (180 / Math.PI); // 0 = right, 90 = down
    const s = Math.round(a / 45); // -4..4
    const table: Record<number, Look> = {
      0: { x: 1, y: 0 }, 1: { x: 1, y: 1 }, 2: { x: 0, y: 1 }, 3: { x: -1, y: 1 }, 4: { x: -1, y: 0 },
      [-4]: { x: -1, y: 0 }, [-3]: { x: -1, y: -1 }, [-2]: { x: 0, y: -1 }, [-1]: { x: 1, y: -1 }
    };
    return table[s];
  }

  private setTarget(l: Look): void {
    this.tx = l.x;
    this.ty = l.y;
    this.kick();
  }

  private armIdle(): void {
    if (this.idleTimer) clearTimeout(this.idleTimer);
    this.idleTimer = setTimeout(() => this.goIdle(), IDLE_AFTER_MS);
  }

  /** Slowly turn back to look at the viewer. */
  private goIdle(): void {
    if (this.destroyed) return;
    if (this.idleTimer) clearTimeout(this.idleTimer);
    this.soft = true;
    this.setTarget({ x: 0, y: 0 });
    this.scheduleGlance();
  }

  // ------------------------------------------------------------------ idle glances

  private scheduleGlance(): void {
    this.clearGlance();
    this.glanceTimer = setTimeout(() => this.glance(), 3500 + Math.random() * 4500);
  }

  private clearGlance(): void {
    if (this.glanceTimer) clearTimeout(this.glanceTimer);
    if (this.holdTimer) clearTimeout(this.holdTimer);
    this.glanceTimer = this.holdTimer = null;
  }

  private glance(): void {
    if (this.destroyed || !this.visible || document.hidden) return this.scheduleGlance();
    const options: Look[] = [
      { x: -1, y: 0 }, { x: 1, y: 0 }, { x: 0, y: -1 }, { x: -1, y: -1 }, { x: 1, y: -1 }, { x: 0, y: 1 }
    ];
    const pick = options[Math.floor(Math.random() * options.length)];
    this.soft = true;
    this.setTarget(pick);
    this.holdTimer = setTimeout(() => {
      this.soft = true;
      this.setTarget({ x: 0, y: 0 });
      this.scheduleGlance();
    }, 900 + Math.random() * 700);
  }

  // ------------------------------------------------------------------ spring and drawing

  private kick(): void {
    if (this.raf || this.destroyed || !this.visible || document.hidden || this.reduced) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  private stop(): void {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private readonly frame = (now: number): void => {
    this.raf = 0;
    const dt = Math.min(0.04, (now - this.last) / 1000);
    this.last = now;
    // a slightly under-damped spring: soft arrival with a hint of settle. Slower when returning.
    const k = this.soft ? 16 : 85;
    const c = this.soft ? 6.5 : 12.5;
    this.vx += (k * (this.tx - this.px) - c * this.vx) * dt;
    this.vy += (k * (this.ty - this.py) - c * this.vy) * dt;
    this.px = clamp(this.px + this.vx * dt, -1, 1);
    this.py = clamp(this.py + this.vy * dt, -1, 1);
    this.render();
    const settled = Math.abs(this.tx - this.px) < 0.002 && Math.abs(this.ty - this.py) < 0.002 && Math.abs(this.vx) < 0.01 && Math.abs(this.vy) < 0.01;
    if (settled) {
      this.px = this.tx;
      this.py = this.ty;
      this.vx = this.vy = 0;
      this.render();
      return; // nothing to animate until the next input
    }
    this.raf = requestAnimationFrame(this.frame);
  };

  /** Bilinear blend of the four frames around the blend position (so at most four are visible). */
  private render(): void {
    const gx = this.px + 1; // 0..2
    const gy = this.py + 1;
    const x0 = Math.min(1, Math.floor(gx));
    const y0 = Math.min(1, Math.floor(gy));
    // sharpened blend: the two faces only overlap for a very short moment, so no double-exposure shows
    const sharp = (t: number) => {
      const u = Math.min(1, Math.max(0, (t - 0.42) / 0.16));
      return u * u * (3 - 2 * u);
    };
    const fx = sharp(gx - x0);
    const fy = sharp(gy - y0);
    const w = new Array(9).fill(0);
    w[y0 * 3 + x0] = (1 - fx) * (1 - fy);
    w[y0 * 3 + x0 + 1] = fx * (1 - fy);
    w[(y0 + 1) * 3 + x0] = (1 - fx) * fy;
    w[(y0 + 1) * 3 + x0 + 1] = fx * fy;
    // draw order: the strongest frame is fully opaque underneath, others fade over it
    let base = 0;
    w.forEach((v, i) => {
      if (v > w[base]) base = i;
    });
    this.imgs.forEach((img, i) => {
      if (!img) return;
      const o = i === base ? 1 : w[i] / (w[i] + w[base]);
      img.style.opacity = o < 0.004 ? '0' : String(Math.round(o * 1000) / 1000);
      img.style.zIndex = i === base ? '1' : '2';
    });
  }

  destroy(): void {
    this.destroyed = true;
    this.stop();
    this.clearGlance();
    if (this.idleTimer) clearTimeout(this.idleTimer);
    this.off.forEach((f) => f());
    this.io?.disconnect();
  }
}

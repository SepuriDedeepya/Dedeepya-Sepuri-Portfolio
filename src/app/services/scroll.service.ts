import { DestroyRef, Injectable, inject, signal } from '@angular/core';

export const SECTION_IDS = ['home', 'journey', 'growth', 'experience', 'projects', 'skills', 'contact'];

@Injectable({ providedIn: 'root' })
export class ScrollService {
  readonly progress = signal(0);
  readonly active = signal('home');
  private ticking = false;
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    const run = () => {
      this.ticking = false;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      this.progress.set(Math.min(1, Math.max(0, window.scrollY / max)));
      const line = window.innerHeight * 0.35;
      let cur = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) cur = id;
      }
      this.active.set(cur);
    };
    const onScroll = () => {
      if (!this.ticking) {
        this.ticking = true;
        requestAnimationFrame(run);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    });
    run();
  }
}

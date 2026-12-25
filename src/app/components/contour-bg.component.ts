import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgFor } from '@angular/common';

/** A quiet topographic-map background, drawn from code. Fixed behind everything. */
@Component({
  selector: 'app-contour-bg',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgFor],
  template: `
    <svg class="contour" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g class="contour-g"><path *ngFor="let d of paths" [attr.d]="d" /></g>
    </svg>
    <div class="contour-fade" aria-hidden="true"></div>
  `
})
export class ContourBgComponent {
  readonly paths: string[] = [];

  constructor() {
    const centres: [number, number, number][] = [
      [170, 210, 0.7],
      [840, 330, 1.9],
      [380, 800, 3.1],
      [930, 900, 4.4]
    ];
    for (const [cx, cy, ph] of centres) {
      for (let k = 1; k <= 13; k++) {
        const base = k * 36 + 14;
        let d = '';
        const n = 96;
        for (let i = 0; i <= n; i++) {
          const a = (i / n) * Math.PI * 2;
          const wob =
            1 +
            0.16 * Math.sin(3 * a + ph + k * 0.27) +
            0.09 * Math.sin(5 * a + ph * 2 - k * 0.19) +
            0.05 * Math.sin(8 * a + k * 0.5);
          const r = base * wob;
          d += `${i === 0 ? 'M' : 'L'}${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r * 0.86).toFixed(1)}`;
        }
        this.paths.push(d + 'Z');
      }
    }
  }
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { BRING, GROWTH, HABITS, QUOTE } from '../data/portfolio.data';
import { RevealDirective } from '../directives/reveal.directive';

@Component({
  selector: 'app-growth',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgFor, RevealDirective],
  template: `
    <section id="growth" class="section wrap">
      <header class="head" appReveal>
        <p class="eyebrow">Engineering Evolution</p>
        <h2>From Foundational Execution to Engineering Ownership.</h2>
        <p class="sub">A deliberate evolution in how I design reusable architectures, approach performance, engineer robust forms, and contribute across the full stack. Each milestone reflects a more refined engineering perspective, measurable progress, and a growing commitment to building scalable, maintainable solutions.</p>
      </header>

      <div class="growth">
        <article class="grow" *ngFor="let g of growth; let i = index" appReveal [revealDelay]="i * 80">
          <h3>{{ g.area }}</h3>
          <div class="then"><small>Earlier Approach</small><p>{{ g.then }}</p></div>
          <div class="now"><small>Current Approach</small><p>{{ g.now }}</p></div>
          <p class="proof">{{ g.proof }}</p>
        </article>
      </div>

      <div class="duo">
        <div>
          <h3 class="mini-head" appReveal>Learning Practices</h3>
          <div class="stack">
            <article class="card slim" *ngFor="let h of habits; let i = index" appReveal [revealDelay]="i * 70">
              <h4>{{ h.title }}</h4>
              <p>{{ h.text }}</p>
            </article>
          </div>
        </div>
        <div>
          <h3 class="mini-head" appReveal>What I Bring to Engineering Teams</h3>
          <div class="stack">
            <article class="card slim gold" *ngFor="let b of bring; let i = index" appReveal [revealDelay]="i * 70">
              <h4>{{ b.title }}</h4>
              <p>{{ b.text }}</p>
            </article>
          </div>
        </div>
      </div>

      <blockquote class="quote" appReveal>“{{ quote }}”</blockquote>
    </section>
  `
})
export class GrowthComponent {
  readonly growth = GROWTH;
  readonly habits = HABITS;
  readonly bring = BRING;
  readonly quote = QUOTE;
}

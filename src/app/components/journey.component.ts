import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { JOURNEY } from '../data/portfolio.data';
import { RevealDirective } from '../directives/reveal.directive';

@Component({
  selector: 'app-journey',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgFor, RevealDirective],
  template: `
    <section id="journey" class="section wrap">
      <header class="head" appReveal>
        <p class="eyebrow">Career Trajectory</p>
        <h2>The Evolution of an Engineer.</h2>
        <p class="sub">Five chapters, one direction: forward. A short walk through how I got here, and what each step taught me.</p>
      </header>
      <ol class="trail">
        <li class="trail-item" *ngFor="let c of chapters; let i = index" [class.right]="i % 2 === 1" appReveal>
          <span class="trail-dot" aria-hidden="true"></span>
          <article class="card">
            <p class="when">{{ c.when }} <em>{{ c.mood }}</em></p>
            <h3>{{ c.title }}</h3>
            <p>{{ c.text }}</p>
          </article>
        </li>
      </ol>
    </section>
  `
})
export class JourneyComponent {
  readonly chapters = JOURNEY;
}

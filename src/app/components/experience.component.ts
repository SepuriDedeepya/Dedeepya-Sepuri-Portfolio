import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { EXPERIENCE, OZRIT, durationLabel, monthsSince } from '../data/portfolio.data';
import { RevealDirective } from '../directives/reveal.directive';
import { RichComponent } from '../ui/rich.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgFor, NgIf, RevealDirective, RichComponent],
  template: `
    <section id="experience" class="section wrap">
      <header class="head" appReveal>
        <p class="eyebrow">Professional Journey</p>
        <h2>Professional Experience &amp; Contributions.</h2>
      </header>
      <div class="exp-list">
        <article class="exp card" *ngFor="let e of jobs; let i = index" appReveal [revealDelay]="i * 90">
          <div class="exp-top">
            <div>
              <h3>{{ e.company }}</h3>
              <p class="role">{{ e.role }}</p>
            </div>
            <p class="period">
              {{ e.period }}
              <small *ngIf="e.live">{{ duration }} so far</small>
            </p>
          </div>
          <p class="exp-sum">{{ e.summary }}</p>
          <ul class="ticks">
            <li *ngFor="let p of e.points">{{ p }}</li>
          </ul>
          <p class="tags">
            <span class="tag" *ngFor="let t of e.tools"><app-rich [text]="t" /></span>
          </p>
        </article>
      </div>
    </section>
  `
})
export class ExperienceComponent {
  readonly jobs = EXPERIENCE;
  readonly duration = durationLabel(monthsSince(OZRIT.start.year, OZRIT.start.month));
}

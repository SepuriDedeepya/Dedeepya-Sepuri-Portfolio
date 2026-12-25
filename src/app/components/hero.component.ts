import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { GLANCE, PROFILE } from '../data/portfolio.data';
import { CountUpDirective } from '../directives/count-up.directive';
import { RevealDirective } from '../directives/reveal.directive';
import { HeroCharacterComponent } from '../hero-character/hero-character.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgFor, RevealDirective, CountUpDirective, HeroCharacterComponent],
  template: `
    <section id="home" class="hero wrap">
      <div class="hero-copy">
        <span class="status" appReveal><i></i>{{ p.status }}</span>
        <p class="eyebrow" appReveal [revealDelay]="60">{{ p.name }} · {{ p.title }}</p>
        <h1 appReveal [revealDelay]="120">{{ p.headline }}</h1>
        <p class="lead" appReveal [revealDelay]="200">{{ p.intro }}</p>
        <div class="cta" appReveal [revealDelay]="280">
          <a class="btn" href="#projects" (click)="jump($event)">See my work</a>
          <a class="btn btn-ghost" [href]="p.resume" download>Download résumé</a>
        </div>
        <p class="meta" appReveal [revealDelay]="340">{{ p.location }} · Telugu, English, Hindi</p>
      </div>
      <div id="guide-slot" class="hero-slot"><app-hero-character /></div>
    </section>

    <section class="glance wrap" aria-label="Engineering impact at a glance">
      <div class="glance-grid">
        <div class="stat" *ngFor="let s of glance; let i = index" appReveal [revealDelay]="i * 90">
          <b [appCountUp]="s.value" [suffix]="s.suffix"></b>
          <span>{{ s.label }}</span>
        </div>
      </div>
    </section>
  `
})
export class HeroComponent {
  readonly p = PROFILE;
  readonly glance = GLANCE;
  jump(e: Event): void {
    e.preventDefault();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('projects')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }
}

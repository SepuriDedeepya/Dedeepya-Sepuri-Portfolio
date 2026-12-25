import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { CREDENTIALS, EDUCATION, PROFILE, SKILL_LEVELS } from '../data/portfolio.data';
import { RevealDirective } from '../directives/reveal.directive';
import { RichComponent } from '../ui/rich.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgFor, NgIf, RevealDirective, RichComponent],
  template: `
    <section id="skills" class="section wrap">
      <header class="head" appReveal>
        <p class="eyebrow">Technical Expertise</p>
        <h2>Technical Expertise &amp; Proficiency.</h2>
        <p class="sub">Hover a technical word for a plain-English meaning.</p>
      </header>
      <div class="levels">
        <article class="level card" *ngFor="let l of levels; let i = index" appReveal [revealDelay]="i * 90">
          <h3>{{ l.level }}</h3>
          <p class="note">{{ l.note }}</p>
          <p class="tags">
            <span class="tag" *ngFor="let it of l.items"><app-rich [text]="it" /></span>
          </p>
        </article>
      </div>

      <div class="duo">
        <div>
          <h3 class="mini-head" appReveal>Continuous Development</h3>
          <div class="stack">
            <article class="card slim" *ngFor="let c of creds" appReveal>
              <h4>{{ c.title }}</h4>
              <p class="by">{{ c.by }}</p>
              <p>{{ c.text }}</p>
            </article>
          </div>
        </div>
        <div>
          <h3 class="mini-head" appReveal>Education and languages</h3>
          <div class="stack">
            <article class="card slim" appReveal>
              <h4>{{ edu.degree }}</h4>
              <p class="by">{{ edu.period }}<ng-container *ngIf="edu.institution"> · {{ edu.institution }}</ng-container></p>
            </article>
            <article class="card slim" appReveal>
              <h4>Languages</h4>
              <p><span class="lang" *ngFor="let l of langs">{{ l.name }} <em>{{ l.level }}</em></span></p>
            </article>
          </div>
        </div>
      </div>
    </section>
  `
})
export class SkillsComponent {
  readonly levels = SKILL_LEVELS;
  readonly creds = CREDENTIALS;
  readonly edu = EDUCATION;
  readonly langs = PROFILE.languages;
}

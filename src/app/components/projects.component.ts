import { ChangeDetectionStrategy, Component, EventEmitter, Output, computed, signal } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { DemoType, PROJECTS, PROJECT_FILTERS } from '../data/portfolio.data';
import { RevealDirective } from '../directives/reveal.directive';
import { RichComponent } from '../ui/rich.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgFor, NgIf, RevealDirective, RichComponent],
  template: `
    <section id="projects" class="section wrap">
      <header class="head" appReveal>
        <p class="eyebrow">Selected Work</p>
        <h2>Selected Engineering Work.</h2>
        <p class="sub">An overview of the engineering challenges, technical contributions and delivered impact behind selected products. Client projects are private, so there are no public links, and I describe my part without sharing any client data.</p>
      </header>
      <div class="chips" role="group" aria-label="Filter projects" appReveal>
        <button type="button" class="chip" *ngFor="let f of filters" [class.on]="f === filter()" (click)="filter.set(f)">{{ f }}</button>
      </div>
      <div class="proj-grid">
        <article class="proj card" *ngFor="let p of shown()" appReveal>
          <p class="proj-kind">{{ p.kind }} <span>{{ p.period }}</span></p>
          <h3>{{ p.title }}</h3>
          <dl>
            <dt>Engineering Challenge</dt><dd>{{ p.problem }}</dd>
            <dt>Technical Contribution</dt><dd><app-rich [text]="p.built" /></dd>
            <dt>Delivered Impact</dt><dd class="out">{{ p.outcome }}</dd>
          </dl>
          <p class="tags">
            <span class="tag" *ngFor="let t of p.tools"><app-rich [text]="t" /></span>
          </p>
          <button type="button" class="btn btn-small" *ngIf="p.demo" (click)="demo.emit(p.demo)">Explore Implementation</button>
        </article>
      </div>
    </section>
  `
})
export class ProjectsComponent {
  @Output() demo = new EventEmitter<DemoType>();
  readonly filters = PROJECT_FILTERS;
  readonly filter = signal('All');
  readonly shown = computed(() => PROJECTS.filter((p) => this.filter() === 'All' || p.filter === this.filter()));
}

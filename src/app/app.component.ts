import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { ContactComponent } from './components/contact.component';
import { ContourBgComponent } from './components/contour-bg.component';
import { DemoModalComponent } from './components/demo-modal.component';
import { ExperienceComponent } from './components/experience.component';
import { FooterComponent } from './components/footer.component';
import { GrowthComponent } from './components/growth.component';
import { HeroComponent } from './components/hero.component';
import { JourneyComponent } from './components/journey.component';
import { NavbarComponent } from './components/navbar.component';
import { ProjectsComponent } from './components/projects.component';
import { SkillsComponent } from './components/skills.component';
import { DemoType } from './data/portfolio.data';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NgIf, ContourBgComponent, NavbarComponent, HeroComponent, JourneyComponent, GrowthComponent, ExperienceComponent,
    ProjectsComponent, SkillsComponent, ContactComponent, FooterComponent, DemoModalComponent
  ],
  template: `
    <a class="skip" href="#main">Skip to content</a>
    <app-contour-bg />
    <app-navbar />
    <main id="main" class="main">
      <app-hero />
      <app-journey />
      <app-growth />
      <app-experience />
      <app-projects (demo)="demo.set($event)" />
      <app-skills />
      <app-contact />
      <app-footer />
    </main>
    <app-demo-modal *ngIf="demo() as d" [type]="d" (closed)="demo.set(null)" />
  `
})
export class AppComponent {
  readonly demo = signal<DemoType | null>(null);
}

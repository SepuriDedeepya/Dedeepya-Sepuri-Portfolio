import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { NAV, PROFILE } from '../data/portfolio.data';
import { ScrollService } from '../services/scroll.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgFor, NgIf],
  template: `
    <header class="nav-wrap" [class.menu-open]="open()">
      <nav class="nav" aria-label="Main">
        <a class="nav-brand" href="#home" (click)="go($event, 'home')" aria-label="Home">DS</a>
        <ul class="nav-links" id="nav-links">
          <li *ngFor="let n of nav">
            <a [href]="'#' + n.id" [class.on]="isOn(n.targets)" [attr.aria-current]="isOn(n.targets) ? 'location' : null" (click)="go($event, n.targets[0])">{{ n.label }}</a>
          </li>
        </ul>
        <a class="btn btn-small nav-cv" [href]="p.resume" download>Résumé</a>
        <span class="nav-here" aria-hidden="true">{{ currentLabel() }}</span>
        <button type="button" class="nav-toggle" (click)="toggle()" [attr.aria-expanded]="open()" aria-controls="nav-sheet" [attr.aria-label]="open() ? 'Close menu' : 'Open menu'">
          <span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>
        </button>
      </nav>
      <div class="nav-progress" aria-hidden="true"><i [style.transform]="'scaleX(' + scroll.progress() + ')'"></i></div>
      <div class="nav-sheet" id="nav-sheet" *ngIf="open()">
        <a *ngFor="let n of nav" [href]="'#' + n.id" [class.on]="isOn(n.targets)" [attr.aria-current]="isOn(n.targets) ? 'location' : null" (click)="go($event, n.targets[0])">{{ n.label }}</a>
        <a class="btn nav-sheet-cv" [href]="p.resume" download (click)="close()">Download résumé</a>
      </div>
    </header>
    <div class="nav-scrim" *ngIf="open()" (click)="close()"></div>
  `
})
export class NavbarComponent {
  readonly nav = NAV;
  readonly p = PROFILE;
  readonly scroll = inject(ScrollService);
  readonly open = signal(false);

  isOn(targets: string[]): boolean {
    return targets.includes(this.scroll.active());
  }

  currentLabel(): string {
    return this.nav.find((n) => this.isOn(n.targets))?.label ?? 'Home';
  }

  toggle(): void {
    this.open.update((v) => !v);
  }

  close(): void {
    this.open.set(false);
  }

  go(e: Event, id: string): void {
    e.preventDefault();
    this.close();
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }

  @HostListener('document:keydown.escape')
  onEsc(): void {
    this.close();
  }

  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth > 900) this.close();
  }
}

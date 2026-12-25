import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';
import { RevealDirective } from '../directives/reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  template: `
    <section id="contact" class="section wrap">
      <div class="contact card" appReveal>
        <p class="eyebrow">Contact</p>
        <h2>Let’s Build Something Meaningful.</h2>
        <p class="sub">If you’re hiring for Angular or full-stack work, I’d love to hear about your team.</p>
        <div class="cta">
          <a class="btn" [href]="'mailto:' + p.email">Email me</a>
          <button type="button" class="btn btn-ghost" (click)="copy()">{{ copyLabel() }}</button>
          <a class="btn btn-ghost" [href]="p.resume" download>Résumé</a>
        </div>
        <p class="links">
          <a [href]="p.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a [href]="p.github" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a [href]="'tel:' + phoneHref">{{ p.phone }}</a>
          <span>{{ p.email }}</span>
        </p>
      </div>
    </section>
  `
})
export class ContactComponent implements OnDestroy {
  readonly p = PROFILE;
  readonly phoneHref = this.p.phone.replace(/\s+/g, '');
  readonly copyLabel = signal('Copy email');
  private resetTimer: ReturnType<typeof setTimeout> | null = null;

  async copy(): Promise<void> {
    let ok = false;
    try {
      await navigator.clipboard.writeText(this.p.email);
      ok = true;
    } catch {
      ok = this.fallbackCopy(this.p.email);
    }
    this.copyLabel.set(ok ? 'Copied!' : 'Copy failed');
    if (this.resetTimer) clearTimeout(this.resetTimer);
    this.resetTimer = setTimeout(() => this.copyLabel.set('Copy email'), 2400);
  }

  private fallbackCopy(text: string): boolean {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const copied = document.execCommand('copy');
      area.remove();
      return copied;
    } catch {
      return false;
    }
  }

  ngOnDestroy(): void {
    if (this.resetTimer) clearTimeout(this.resetTimer);
  }
}

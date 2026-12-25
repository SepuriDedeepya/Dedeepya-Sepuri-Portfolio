import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { NgFor } from '@angular/common';
import { FRAMES, GazeCharacter } from './gaze-character';

/** Her character in the hero: the nine frames live in public/hero/. See gaze-character.ts. */
@Component({
  selector: 'app-hero-character',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgFor],
  template: `
    <div #stage class="hc" role="img" aria-label="Illustration of Dedeepya, looking toward your cursor">
      <div class="hc-glow" aria-hidden="true"></div>
      <img
        *ngFor="let f of frames"
        class="hc-img"
        [attr.data-f]="f"
        [src]="'hero/' + f + '.webp'"
        alt=""
        draggable="false"
        [style.opacity]="f === 'c' ? 1 : 0"
        [attr.loading]="f === 'c' ? 'eager' : null"
        [attr.fetchpriority]="f === 'c' ? 'high' : null"
        decoding="async"
      />
    </div>
  `
})
export class HeroCharacterComponent implements AfterViewInit, OnDestroy {
  readonly frames = FRAMES;
  @ViewChild('stage', { static: true }) stage!: ElementRef<HTMLElement>;
  private gaze: GazeCharacter | null = null;

  ngAfterViewInit(): void {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.gaze = new GazeCharacter(this.stage.nativeElement, reduced);
  }

  ngOnDestroy(): void {
    this.gaze?.destroy();
  }
}

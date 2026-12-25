import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { GlossPipe } from './gloss.pipe';

/** Text where technical words show a plain-English tip on hover or focus. */
@Component({
  selector: 'app-rich',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgFor, NgIf, GlossPipe],
  template: `<ng-container *ngFor="let s of text | gloss"
    ><abbr *ngIf="s.tip; else plain" class="gl" tabindex="0" [attr.data-tip]="s.tip">{{ s.t }}</abbr
    ><ng-template #plain>{{ s.t }}</ng-template></ng-container
  >`
})
export class RichComponent {
  @Input() text = '';
}

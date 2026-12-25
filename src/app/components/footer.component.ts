import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<footer class="foot wrap"><span>© {{ year }} {{ p.name }}</span><span>Built with Angular</span></footer>`
})
export class FooterComponent {
  readonly p = PROFILE;
  readonly year = new Date().getFullYear();
}

import { ChangeDetectionStrategy, Component } from '@angular/core';

import { COMPANY_VALUES } from '../../core/constants/landing-content';
import { LandingIconComponent } from '../../core/layout/landing-icon/landing-icon.component';
import { SectionHeadingComponent } from '../../core/layout/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'landing-why-us',
  standalone: true,
  imports: [LandingIconComponent, SectionHeadingComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './why-us.component.html',
  styleUrl: './why-us.component.css',
})
export class WhyUsComponent {
  protected readonly COMPANY_VALUES = COMPANY_VALUES;
}

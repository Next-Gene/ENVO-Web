import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SERVICES } from '../../core/constants/landing-content';
import { LandingIconComponent } from '../../core/layout/landing-icon/landing-icon.component';
import { SectionHeadingComponent } from '../../core/layout/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'landing-services',
  standalone: true,
  imports: [LandingIconComponent, SectionHeadingComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
})
export class ServicesComponent {
  protected readonly SERVICES = SERVICES;
}

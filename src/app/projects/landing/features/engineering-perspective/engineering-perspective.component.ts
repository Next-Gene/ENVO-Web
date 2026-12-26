import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SectionHeadingComponent } from '../../core/layout/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'landing-engineering-perspective',
  standalone: true,
  imports: [SectionHeadingComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './engineering-perspective.component.html',
  styleUrl: './engineering-perspective.component.css',
})
export class EngineeringPerspectiveComponent {}

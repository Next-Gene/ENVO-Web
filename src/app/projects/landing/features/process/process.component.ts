import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PROCESS_STEPS } from '../../core/constants/landing-content';
import { SectionHeadingComponent } from '../../core/layout/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'landing-process',
  standalone: true,
  imports: [SectionHeadingComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './process.component.html',
  styleUrl: './process.component.css',
})
export class ProcessComponent {
  protected readonly PROCESS_STEPS = PROCESS_STEPS;
}

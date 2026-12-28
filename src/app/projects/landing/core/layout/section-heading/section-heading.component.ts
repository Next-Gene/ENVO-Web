import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { RevealOnScrollDirective } from '../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'landing-section-heading',
  standalone: true,
  imports: [RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './section-heading.component.html',
  styleUrl: './section-heading.component.css',
})
export class SectionHeadingComponent {
  @Input({ required: true }) title!: string;
  @Input() headingId = '';
  @Input() eyebrow = '';
  @Input() description = '';
  @Input() centered = false;
}

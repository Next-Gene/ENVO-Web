import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'landing-section-heading',
  standalone: true,
  imports: [RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="section-heading" [class.section-heading--centered]="centered" landingReveal>
      @if (eyebrow) {
        <p class="section-heading__eyebrow">{{ eyebrow }}</p>
      }
      <h2 [id]="headingId || null">{{ title }}</h2>
      @if (description) {
        <p class="section-heading__description">{{ description }}</p>
      }
    </div>
  `,
  styles: `
    :host { display: block; }
    .section-heading { max-width: 44rem; }
    .section-heading--centered { margin-inline: auto; text-align: center; }
    .section-heading__eyebrow { margin: 0 0 .9rem; color: var(--landing-accent); font-size: .75rem; font-weight: 700; letter-spacing: .13em; text-transform: uppercase; }
    h2 { margin: 0; color: var(--landing-ink); font-size: clamp(2rem, 4vw, 3.2rem); font-weight: 600; letter-spacing: -.055em; line-height: 1.08; }
    .section-heading__description { max-width: 39rem; margin: 1.15rem 0 0; color: var(--landing-muted); font-size: 1.05rem; line-height: 1.75; }
    .section-heading--centered .section-heading__description { margin-inline: auto; }
    :host ::ng-deep .landing-reveal--ready { opacity: 0; translate: 0 1.25rem; transition: opacity .72s cubic-bezier(.2,.7,.2,1), translate .72s cubic-bezier(.2,.7,.2,1); }
    :host ::ng-deep .landing-reveal.is-revealed { opacity: 1; translate: 0 0; }
    @media (prefers-reduced-motion: reduce) { :host ::ng-deep .landing-reveal--ready { opacity: 1; translate: none; transition: none; } }
  `,
})
export class SectionHeadingComponent {
  @Input({ required: true }) title!: string;
  @Input() headingId = '';
  @Input() eyebrow = '';
  @Input() description = '';
  @Input() centered = false;
}

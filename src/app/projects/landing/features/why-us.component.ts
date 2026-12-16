import { ChangeDetectionStrategy, Component } from '@angular/core';

import { COMPANY_VALUES } from '../core/constants/landing-content';
import { LandingIconComponent } from '../shared/components/landing-icon/landing-icon.component';
import { SectionHeadingComponent } from '../shared/components/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'landing-why-us',
  standalone: true,
  imports: [LandingIconComponent, SectionHeadingComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="why section" id="why-us" aria-labelledby="why-title">
      <div class="container why__layout">
        <div class="why__intro">
          <landing-section-heading
            headingId="why-title"
            eyebrow="Why partner with us"
            title="Build with clarity. Move with purpose."
            description="Good engineering begins with understanding the whole picture: the people doing the work, the systems they depend on, and the direction they are moving toward."
          />
          <a class="text-link" href="#process">See how we work <span aria-hidden="true">→</span></a>
        </div>
        <div class="why__list" landingReveal>
          @for (value of COMPANY_VALUES; track value.title; let index = $index) {
            <article class="value-row">
              <span class="value-row__number">0{{ index + 1 }}</span>
              <span class="value-row__icon"><landing-icon [name]="value.icon" [size]="19" /></span>
              <div><h3>{{ value.title }}</h3><p>{{ value.description }}</p></div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .container { width: min(100% - 3rem, 76rem); margin-inline: auto; }
    .section { padding: clamp(5rem, 9vw, 8rem) 0; }
    .why { scroll-margin-top: 5rem; background: var(--landing-surface); }
    .why__layout { display: grid; grid-template-columns: .85fr 1.15fr; gap: clamp(3rem, 8vw, 7rem); }
    .why__intro { position: sticky; top: 7rem; align-self: start; }
    .text-link { display: inline-flex; align-items: center; gap: .6rem; margin-top: 1.7rem; color: var(--landing-accent); font-size: .88rem; font-weight: 650; text-decoration: none; }
    .text-link span { transition: transform .18s ease; }
    .text-link:hover span { transform: translateX(.2rem); }
    .why__list { border-top: 1px solid var(--landing-line); }
    :host ::ng-deep .why__list.landing-reveal--ready { opacity: 0; translate: 0 1rem; transition: opacity .75s ease, translate .75s ease; }
    :host ::ng-deep .why__list.landing-reveal.is-revealed { opacity: 1; translate: 0 0; }
    @media (prefers-reduced-motion: reduce) { :host ::ng-deep .why__list.landing-reveal--ready { opacity: 1; translate: none; transition: none; } }
    .value-row { display: grid; grid-template-columns: 2rem 2.75rem 1fr; align-items: start; gap: 1rem; padding: 1.45rem 0; border-bottom: 1px solid var(--landing-line); }
    .value-row__number { padding-top: .16rem; color: var(--landing-muted-light); font-family: ui-monospace, monospace; font-size: .69rem; }
    .value-row__icon { display: grid; width: 2.6rem; height: 2.6rem; place-items: center; border: 1px solid var(--landing-line); border-radius: .7rem; background: var(--landing-subtle); color: var(--landing-accent); }
    .value-row:nth-child(2n) .value-row__icon { color: var(--landing-teal); }
    .value-row h3 { margin: .05rem 0 .4rem; color: var(--landing-ink); font-size: .98rem; font-weight: 650; }
    .value-row p { max-width: 29rem; margin: 0; color: var(--landing-muted); font-size: .83rem; line-height: 1.7; }
    @media (max-width: 760px) { .container { width: min(100% - 2.5rem, 76rem); } .why__layout { grid-template-columns: 1fr; gap: 2.5rem; } .why__intro { position: static; } }
    @media (max-width: 520px) { .container { width: min(100% - 2rem, 76rem); } .value-row { grid-template-columns: 1.6rem 2.5rem 1fr; gap: .65rem; } .value-row p { font-size: .8rem; } }
  `,
})
export class WhyUsComponent {
  protected readonly COMPANY_VALUES = COMPANY_VALUES;
}

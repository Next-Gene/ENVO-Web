import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SERVICES } from '../core/constants/landing-content';
import { LandingIconComponent } from '../shared/components/landing-icon/landing-icon.component';
import { SectionHeadingComponent } from '../shared/components/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'landing-services',
  standalone: true,
  imports: [LandingIconComponent, SectionHeadingComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="services section" id="services" aria-labelledby="services-title">
      <div class="container">
        <div class="services__heading">
          <landing-section-heading
            headingId="services-title"
            eyebrow="What we do"
            title="Software is the craft. Systems are the perspective."
            description="ENVO focuses on thoughtful software engineering—from shaping digital systems and architecture to bringing structure and clarity to the work behind them."
          />
          <span class="services__index" aria-hidden="true">01 — 06</span>
        </div>
        <div class="services__grid">
          @for (service of SERVICES; track service.title; let index = $index) {
            <article class="service-card" landingReveal [style.--reveal-delay]="(index % 3) * 90 + 'ms'">
              <div class="service-card__top"><span class="service-card__icon"><landing-icon [name]="service.icon" [size]="21" /></span><span class="service-card__number">0{{ index + 1 }}</span></div>
              <h3>{{ service.title }}</h3>
              <p>{{ service.description }}</p>
              <a class="service-card__link" href="#contact" [attr.aria-label]="'Discuss ' + service.title"><landing-icon name="arrow-up-right" [size]="18" /></a>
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
    .services { scroll-margin-top: 5rem; background: var(--landing-subtle); }
    .services__heading { display: flex; align-items: end; justify-content: space-between; gap: 2rem; }
    .services__index { padding-bottom: .4rem; color: var(--landing-muted); font-family: ui-monospace, monospace; font-size: .72rem; white-space: nowrap; }
    .services__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; margin-top: 3rem; }
    .service-card { position: relative; display: flex; min-height: 15rem; flex-direction: column; padding: 1.45rem; border: 1px solid var(--landing-line); border-radius: .8rem; background: var(--landing-surface); transition: border-color .18s ease, transform .18s ease; transition-delay: var(--reveal-delay, 0ms); }
    :host ::ng-deep .service-card.landing-reveal--ready { opacity: 0; translate: 0 1.2rem; transition: opacity .68s cubic-bezier(.2,.7,.2,1), translate .68s cubic-bezier(.2,.7,.2,1), border-color .18s ease, transform .18s ease; transition-delay: var(--reveal-delay, 0ms); }
    :host ::ng-deep .service-card.landing-reveal.is-revealed { opacity: 1; translate: 0 0; }
    @media (prefers-reduced-motion: reduce) { :host ::ng-deep .service-card.landing-reveal--ready { opacity: 1; translate: none; transition: none; } }
    .service-card:hover { transform: translateY(-3px); border-color: var(--landing-card-hover); }
    .service-card__top { display: flex; align-items: center; justify-content: space-between; }
    .service-card__icon { display: grid; width: 2.7rem; height: 2.7rem; place-items: center; border-radius: .7rem; background: var(--landing-accent-soft); color: var(--landing-accent); }
    .service-card:nth-child(3n + 2) .service-card__icon { background: var(--landing-teal-soft); color: var(--landing-teal); }
    .service-card__number { color: var(--landing-muted-light); font-family: ui-monospace, monospace; font-size: .7rem; }
    .service-card h3 { margin: 1.55rem 0 .5rem; color: var(--landing-ink); font-size: 1.02rem; font-weight: 650; letter-spacing: -.02em; }
    .service-card p { max-width: 20rem; margin: 0; color: var(--landing-muted); font-size: .85rem; line-height: 1.7; }
    .service-card__link { display: grid; width: 2rem; height: 2rem; place-items: center; align-self: flex-end; margin-top: auto; color: var(--landing-accent); text-decoration: none; }
    .service-card__link:focus-visible { outline: 3px solid var(--landing-focus); outline-offset: 2px; border-radius: .3rem; }
    @media (max-width: 800px) { .container { width: min(100% - 2.5rem, 76rem); } .services__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 520px) { .container { width: min(100% - 2rem, 76rem); } .services__heading { align-items: start; } .services__index { display: none; } .services__grid { grid-template-columns: 1fr; gap: .75rem; margin-top: 2rem; } .service-card { min-height: 13.5rem; } }
  `,
})
export class ServicesComponent {
  protected readonly SERVICES = SERVICES;
}

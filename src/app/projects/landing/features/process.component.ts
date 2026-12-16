import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PROCESS_STEPS } from '../core/constants/landing-content';
import { SectionHeadingComponent } from '../shared/components/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'landing-process',
  standalone: true,
  imports: [SectionHeadingComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="process section" id="process" aria-labelledby="process-title">
      <div class="container">
        <landing-section-heading
          headingId="process-title"
          eyebrow="A considered approach"
          title="Make the complex workable."
          description="We value a clear view of what matters, a thoughtful plan, and steady collaboration from first questions through delivery."
          [centered]="true"
        />
        <ol class="process__steps">
          @for (step of PROCESS_STEPS; track step.number) {
            <li class="process-step" landingReveal>
              <span class="process-step__number">{{ step.number }}</span>
              <span class="process-step__node" aria-hidden="true"></span>
              <h3>{{ step.title }}</h3>
              <p>{{ step.description }}</p>
            </li>
          }
        </ol>
        <p class="process__note"><span></span>Good collaboration continues at every step.</p>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .container { width: min(100% - 3rem, 76rem); margin-inline: auto; }
    .section { padding: clamp(5rem, 9vw, 8rem) 0; }
    .process { scroll-margin-top: 5rem; background: var(--landing-subtle); }
    :host ::ng-deep .process-step.landing-reveal--ready { opacity: 0; translate: 0 1rem; transition: opacity .58s ease, translate .58s ease; }
    :host ::ng-deep .process-step.landing-reveal.is-revealed { opacity: 1; translate: 0 0; }
    :host ::ng-deep .process-step.landing-reveal--ready:nth-child(2) { transition-delay: 80ms; }
    :host ::ng-deep .process-step.landing-reveal--ready:nth-child(3) { transition-delay: 160ms; }
    :host ::ng-deep .process-step.landing-reveal--ready:nth-child(4) { transition-delay: 240ms; }
    :host ::ng-deep .process-step.landing-reveal--ready:nth-child(5) { transition-delay: 320ms; }
    @media (prefers-reduced-motion: reduce) { :host ::ng-deep .process-step.landing-reveal--ready { opacity: 1; translate: none; transition: none; } }
    .process__steps { position: relative; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 1.15rem; margin: 4rem 0 0; padding: 0; list-style: none; }
    .process__steps::before { position: absolute; top: 1.12rem; right: 9%; left: 9%; height: 1px; transform: scaleX(.06); transform-origin: left; background: linear-gradient(90deg, var(--landing-teal), var(--landing-process-line) 35%); content: ''; }
    @supports (animation-timeline: view()) { .process__steps::before { animation: process-line-draw linear both; animation-timeline: view(); animation-range: entry 15% cover 42%; } }
    @keyframes process-line-draw { to { transform: scaleX(1); } }
    .process-step { position: relative; z-index: 1; }
    .process-step__number { display: block; margin-bottom: .8rem; color: var(--landing-muted); font-family: ui-monospace, monospace; font-size: .7rem; }
    .process-step__node { display: block; width: 2.2rem; height: 2.2rem; border: .38rem solid var(--landing-process-node-border); border-radius: 50%; background: var(--landing-accent); box-shadow: 0 0 0 1px var(--landing-process-node-ring); transition: box-shadow .3s ease, scale .3s ease; }
    .process-step:hover .process-step__node { scale: 1.08; box-shadow: 0 0 0 .35rem var(--landing-process-node-ring); }
    .process-step:nth-child(2n) .process-step__node { background: var(--landing-teal); }
    .process-step h3 { margin: 1.15rem 0 .5rem; color: var(--landing-ink); font-size: 1rem; font-weight: 650; }
    .process-step p { max-width: 13rem; margin: 0; color: var(--landing-muted); font-size: .81rem; line-height: 1.7; }
    .process__note { display: flex; align-items: center; justify-content: center; gap: .55rem; margin: 3rem 0 0; color: var(--landing-muted); font-size: .78rem; }
    .process__note span { width: .38rem; height: .38rem; border-radius: 50%; background: var(--landing-teal); }
    @media (max-width: 760px) {
      .container { width: min(100% - 2.5rem, 76rem); }
      .process__steps { grid-template-columns: 1fr; gap: 0; margin-top: 3rem; }
      .process__steps::before { top: 1.1rem; right: auto; bottom: 1.2rem; left: 1.05rem; width: 1px; height: auto; transform: scaleY(.06); transform-origin: top; background: linear-gradient(180deg, var(--landing-teal), var(--landing-process-line) 35%); }
      @supports (animation-timeline: view()) { .process__steps::before { animation-name: process-line-draw-vertical; animation-range: entry 10% cover 45%; } }
      @keyframes process-line-draw-vertical { to { transform: scaleY(1); } }
      .process-step { display: grid; grid-template-columns: 2.2rem 1fr; column-gap: 1rem; padding-bottom: 1.65rem; }
      .process-step__number { grid-column: 1; grid-row: 1; align-self: center; margin: 0; transform: translateY(-1.25rem); text-align: center; font-size: .56rem; }
      .process-step__node { grid-column: 1; grid-row: 2 / span 2; }
      .process-step h3 { grid-column: 2; grid-row: 1; margin: 0 0 .4rem; }
      .process-step p { grid-column: 2; grid-row: 2; max-width: 30rem; }
      .process__note { justify-content: flex-start; margin-top: .5rem; }
    }
    @media (prefers-reduced-motion: reduce) { .process__steps::before { transform: none; animation: none; } .process-step__node { transition: none; } }
    @media (max-width: 520px) { .container { width: min(100% - 2rem, 76rem); } }
  `,
})
export class ProcessComponent {
  protected readonly PROCESS_STEPS = PROCESS_STEPS;
}

import { ChangeDetectionStrategy, Component } from '@angular/core';

import { RevealOnScrollDirective } from '../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'landing-direction',
  standalone: true,
  imports: [RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="direction" id="direction" aria-labelledby="direction-title" landingReveal>
      <div class="container direction__layout">
        <div class="direction__eyebrow"><span></span> Looking ahead</div>
        <div class="direction__copy" landingReveal>
          <h2 id="direction-title">Technology keeps changing. <span>Clear thinking keeps its value.</span></h2>
          <p>
            We are interested in the foundations that help software and engineering teams adapt: considered architecture, connected ways of working, and a clearer view of how complex work moves forward.
          </p>
        </div>
        <div class="direction__stamp" aria-hidden="true"><span>Stay</span><span>curious</span><i></i></div>
      </div>
      <div class="direction__ribbon" aria-hidden="true"><div class="direction__ribbon-track"><span>Thoughtful by design</span><i></i><span>Ready to evolve</span><i></i><span>Built with clarity</span><i></i><span>Thoughtful by design</span><i></i><span>Ready to evolve</span><i></i><span>Built with clarity</span><i></i></div></div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .container { width: min(100% - 3rem, 76rem); margin-inline: auto; }
    .direction { position: relative; overflow: hidden; scroll-margin-top: 5rem; padding: clamp(5.5rem, 10vw, 9rem) 0 0; background: var(--landing-direction); }
    .direction__layout { position: relative; display: grid; grid-template-columns: 1fr minmax(0, 2.25fr) auto; align-items: start; gap: clamp(2rem, 5vw, 5rem); padding-bottom: clamp(4rem, 8vw, 7rem); }
    .direction__eyebrow { display: flex; align-items: center; gap: .65rem; padding-top: .6rem; color: var(--landing-accent); font-size: .7rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
    .direction__eyebrow span { width: .48rem; height: .48rem; border-radius: 50%; background: var(--landing-teal); box-shadow: 0 0 0 .25rem var(--landing-teal-soft); }
    .direction__copy { max-width: 52rem; }
    :host ::ng-deep .direction__copy.landing-reveal--ready { opacity: 0; translate: 0 1.25rem; transition: opacity .8s ease, translate .8s ease; }
    :host ::ng-deep .direction__copy.landing-reveal.is-revealed { opacity: 1; translate: 0 0; }
    .direction__copy h2 { margin: 0; color: var(--landing-ink); font-size: clamp(2.6rem, 5.4vw, 5.1rem); font-weight: 570; letter-spacing: -.075em; line-height: 1.02; }
    .direction__copy h2 span { color: var(--landing-accent); }
    .direction__copy p { max-width: 39rem; margin: 1.5rem 0 0; color: var(--landing-muted); font-size: .96rem; line-height: 1.8; }
    .direction__stamp { display: flex; width: 5.8rem; height: 5.8rem; flex-direction: column; align-items: center; justify-content: center; gap: .08rem; margin-top: .8rem; transform: rotate(8deg); border: 1px solid var(--landing-direction-stamp); border-radius: 50%; color: var(--landing-accent); font-size: .7rem; font-weight: 650; line-height: 1.05; }
    .direction__stamp span:nth-child(2) { color: var(--landing-teal); }
    .direction__stamp i { position: absolute; width: .35rem; height: .35rem; transform: translate(2.7rem, -2.6rem); border-radius: 50%; background: var(--landing-teal); }
    .direction.landing-reveal--ready .direction__ribbon-track { animation-play-state: paused; }
    .direction.landing-reveal.is-revealed .direction__ribbon-track { animation-play-state: running; }
    @media (prefers-reduced-motion: reduce) { :host ::ng-deep .direction__copy.landing-reveal--ready { opacity: 1; translate: none; transition: none; } }
    .direction__ribbon { overflow: hidden; padding: 1.08rem 0; border-top: 1px solid var(--landing-direction-rule); background: var(--landing-direction-band); color: var(--landing-direction-muted); }
    .direction__ribbon-track { display: flex; width: max-content; align-items: center; gap: clamp(1.2rem, 4vw, 3.5rem); animation: direction-ribbon 36s linear infinite; }
    .direction__ribbon-track span { font-size: .69rem; font-weight: 600; letter-spacing: .11em; text-transform: uppercase; white-space: nowrap; }
    .direction__ribbon-track i { width: .34rem; height: .34rem; border-radius: 50%; background: var(--landing-contact-teal); }
    @keyframes direction-ribbon { to { transform: translateX(-50%); } }
    @media (max-width: 760px) { .container { width: min(100% - 2.5rem, 76rem); } .direction__layout { grid-template-columns: 1fr auto; gap: 1.8rem; } .direction__eyebrow { grid-column: 1 / -1; } .direction__copy { grid-column: 1; } .direction__stamp { grid-column: 2; grid-row: 2; width: 4.5rem; height: 4.5rem; margin-top: 1rem; font-size: .62rem; } .direction__stamp i { transform: translate(2.1rem, -2rem); } }
    @media (max-width: 520px) { .container { width: min(100% - 2rem, 76rem); } .direction { padding-top: 4.8rem; } .direction__layout { grid-template-columns: 1fr; gap: 1.2rem; } .direction__eyebrow, .direction__copy { grid-column: 1; } .direction__copy h2 { font-size: clamp(2.65rem, 13vw, 4.1rem); } .direction__copy p { margin-top: 1.1rem; } .direction__stamp { display: none; } }
    @media (prefers-reduced-motion: reduce) { .direction__ribbon-track { animation: none; flex-wrap: wrap; width: auto; } .direction__ribbon-track span:nth-of-type(n + 4), .direction__ribbon-track i:nth-of-type(n + 3) { display: none; } }
  `,
})
export class DirectionComponent { }

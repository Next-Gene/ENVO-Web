import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SectionHeadingComponent } from '../shared/components/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'landing-engineering-perspective',
  standalone: true,
  imports: [SectionHeadingComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="engineering" id="engineering" aria-labelledby="engineering-title">
      <div class="engineering__backdrop" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      <div class="container engineering__layout">
        <div class="engineering__story" landingReveal>
          <landing-section-heading
            headingId="engineering-title"
            eyebrow="Our engineering perspective"
            title="Complexity, made clear."
            description="Thoughtful software work is about more than writing code. It means seeing how architecture, people, priorities, and delivery connect—then shaping a considered way forward."
          />
          <p class="engineering__note">A systems-minded approach to building technology that serves real work.</p>
        </div>
        <div class="systems-visual" aria-hidden="true">
          <div class="systems-visual__ring systems-visual__ring--one"></div>
          <div class="systems-visual__ring systems-visual__ring--two"></div>
          <svg class="systems-visual__wires" viewBox="0 0 560 440" fill="none">
            <path d="M110 98h93q26 0 26 27v41q0 22 24 22h35M450 86h-92q-25 0-25 25v42q0 26-25 26h-43M103 339h94q32 0 32-30v-24q0-25 25-25h35M457 338h-91q-29 0-29-28v-24q0-25-26-25h-33M279 60v80q0 24 1 48M280 259v99" />
            <circle cx="280" cy="219" r="82" />
          </svg>
          <span class="systems-visual__node systems-visual__node--architecture"><i></i><b>Architecture</b><small>Structure &amp; systems</small></span>
          <span class="systems-visual__node systems-visual__node--delivery"><i></i><b>Delivery</b><small>Work &amp; progress</small></span>
          <span class="systems-visual__node systems-visual__node--operations"><i></i><b>Operations</b><small>People &amp; flow</small></span>
          <span class="systems-visual__node systems-visual__node--direction"><i></i><b>Direction</b><small>Purpose &amp; priorities</small></span>
          <span class="systems-visual__core"><span class="systems-visual__core-orbit"></span><span class="systems-visual__core-label">Considered<br />engineering</span></span>
          <span class="systems-visual__pulse systems-visual__pulse--one"></span><span class="systems-visual__pulse systems-visual__pulse--two"></span>
        </div>
      </div>
      <div class="container engineering__footer"><span>Clarity before complexity.</span><span>Structure that supports change.</span></div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .container { width: min(100% - 3rem, 76rem); margin-inline: auto; }
    .engineering { position: relative; overflow: hidden; scroll-margin-top: 5rem; padding: clamp(6rem, 10vw, 9rem) 0 2rem; background: var(--landing-engineering); color: var(--landing-engineering-ink); }
    .engineering__backdrop { position: absolute; inset: 0; pointer-events: none; background-image: linear-gradient(var(--landing-engineering-grid) 1px, transparent 1px), linear-gradient(90deg, var(--landing-engineering-grid) 1px, transparent 1px); background-size: 5rem 5rem; mask-image: linear-gradient(90deg, transparent 4%, black 48%, transparent 100%); opacity: .4; }
    .engineering__backdrop span { position: absolute; width: .5rem; height: .5rem; border-radius: 50%; background: var(--landing-contact-teal); box-shadow: 0 0 1rem var(--landing-engineering-glow); animation: engineering-beacon 4.8s ease-in-out infinite; }
    .engineering__backdrop span:nth-child(1) { top: 18%; left: 53%; }
    .engineering__backdrop span:nth-child(2) { top: 66%; left: 82%; animation-delay: -1.6s; }
    .engineering__backdrop span:nth-child(3) { top: 78%; left: 42%; animation-delay: -3s; }
    .engineering__backdrop span:nth-child(4) { top: 35%; right: 8%; animation-delay: -2.1s; }
    .engineering__layout { position: relative; display: grid; grid-template-columns: .86fr 1.14fr; align-items: center; gap: clamp(2rem, 5vw, 5rem); }
    .engineering__story { position: relative; z-index: 2; }
    :host ::ng-deep .engineering__story.landing-reveal--ready { opacity: 0; translate: 0 1rem; transition: opacity .75s ease, translate .75s ease; }
    :host ::ng-deep .engineering__story.landing-reveal.is-revealed { opacity: 1; translate: 0 0; }
    @media (prefers-reduced-motion: reduce) { :host ::ng-deep .engineering__story.landing-reveal--ready { opacity: 1; translate: none; transition: none; } }
    .engineering__story landing-section-heading { --landing-accent: var(--landing-contact-teal); --landing-ink: var(--landing-engineering-ink); --landing-muted: var(--landing-engineering-muted); }
    .engineering__note { max-width: 25rem; margin: 2rem 0 0; padding-left: 1rem; border-left: 1px solid var(--landing-contact-teal); color: var(--landing-engineering-muted); font-size: .84rem; line-height: 1.75; }
    .systems-visual { position: relative; min-height: 28rem; perspective: 70rem; transform-style: preserve-3d; }
    .engineering.landing-reveal--ready .systems-visual { opacity: 0; translate: 0 1rem; transition: opacity .9s ease, translate .9s ease; }
    .engineering.landing-reveal.is-revealed .systems-visual { opacity: 1; translate: 0 0; }
    .engineering.landing-reveal--ready .engineering__backdrop span, .engineering.landing-reveal--ready .systems-visual__wires path, .engineering.landing-reveal--ready .systems-visual__node, .engineering.landing-reveal--ready .systems-visual__core-orbit, .engineering.landing-reveal--ready .systems-visual__pulse { animation-play-state: paused; }
    .engineering.landing-reveal.is-revealed .engineering__backdrop span, .engineering.landing-reveal.is-revealed .systems-visual__wires path, .engineering.landing-reveal.is-revealed .systems-visual__node, .engineering.landing-reveal.is-revealed .systems-visual__core-orbit, .engineering.landing-reveal.is-revealed .systems-visual__pulse { animation-play-state: running; }
    @media (prefers-reduced-motion: reduce) { .engineering.landing-reveal--ready .systems-visual { opacity: 1; translate: none; transition: none; } }
    .systems-visual__ring { position: absolute; top: 50%; left: 50%; width: 20rem; height: 20rem; border: 1px solid var(--landing-engineering-ring); border-radius: 50%; transform: translate(-50%, -50%) rotateX(68deg) rotateZ(-27deg); }
    .systems-visual__ring--two { width: 16rem; height: 16rem; transform: translate(-50%, -50%) rotateX(68deg) rotateZ(38deg); }
    .systems-visual__wires { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
    .systems-visual__wires path, .systems-visual__wires circle { stroke: var(--landing-engineering-wire); stroke-width: 1; vector-effect: non-scaling-stroke; }
    .systems-visual__wires path { stroke-dasharray: 5 7; animation: engineering-current 14s linear infinite; }
    .systems-visual__node { position: absolute; z-index: 2; display: flex; min-width: 9.5rem; flex-direction: column; gap: .26rem; padding: .86rem 1rem .9rem; transform: translateZ(1.5rem); border: 1px solid var(--landing-engineering-node-line); border-radius: .55rem; background: var(--landing-engineering-node); box-shadow: 0 14px 32px rgb(0 0 0 / 15%); animation: engineering-node-float 7s ease-in-out infinite; }
    .systems-visual__node i { width: .38rem; height: .38rem; margin-bottom: .16rem; border-radius: 50%; background: var(--landing-contact-teal); box-shadow: 0 0 0 .22rem var(--landing-engineering-dot-ring); }
    .systems-visual__node b { color: var(--landing-engineering-ink); font-size: .69rem; font-weight: 600; }
    .systems-visual__node small { color: var(--landing-engineering-muted); font-size: .57rem; }
    .systems-visual__node--architecture { top: 8%; left: 7%; animation-delay: -.5s; }
    .systems-visual__node--delivery { top: 9%; right: 5%; animation-delay: -2s; }
    .systems-visual__node--operations { bottom: 9%; left: 7%; animation-delay: -3.3s; }
    .systems-visual__node--direction { right: 5%; bottom: 9%; animation-delay: -1.5s; }
    .systems-visual__core { position: absolute; z-index: 3; top: 50%; left: 50%; display: grid; width: 8rem; height: 8rem; place-items: center; transform: translate(-50%, -50%) translateZ(4rem); border: 1px solid var(--landing-engineering-core-line); border-radius: 50%; background: radial-gradient(circle at 42% 34%, var(--landing-engineering-core-light), var(--landing-engineering-core)); box-shadow: 0 0 0 1rem var(--landing-engineering-core-ring), 0 18px 55px rgb(0 0 0 / 26%); }
    .systems-visual__core-label { position: relative; z-index: 2; color: white; font-size: .72rem; font-weight: 600; line-height: 1.45; text-align: center; }
    .systems-visual__core-orbit { position: absolute; inset: .7rem; border: 1px dashed var(--landing-engineering-orbit); border-radius: 50%; animation: engineering-orbit 18s linear infinite; }
    .systems-visual__pulse { position: absolute; z-index: 3; width: .55rem; height: .55rem; border: .12rem solid var(--landing-engineering); border-radius: 50%; background: var(--landing-contact-teal); box-shadow: 0 0 0 .3rem var(--landing-engineering-pulse-ring); animation: engineering-pulse 3.6s ease-in-out infinite; }
    .systems-visual__pulse--one { top: 30%; left: 47%; }
    .systems-visual__pulse--two { right: 29%; bottom: 31%; background: var(--landing-accent-bright); animation-delay: -1.8s; }
    .engineering__footer { position: relative; display: flex; justify-content: space-between; gap: 1rem; margin-top: clamp(2.5rem, 6vw, 4.5rem); padding-top: 1.1rem; border-top: 1px solid var(--landing-engineering-rule); color: var(--landing-engineering-muted); font-size: .69rem; letter-spacing: .025em; }
    @keyframes engineering-beacon { 0%, 100% { opacity: .35; scale: .75; } 50% { opacity: 1; scale: 1.2; } }
    @keyframes engineering-current { to { stroke-dashoffset: -84; } }
    @keyframes engineering-node-float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -.35rem; } }
    @keyframes engineering-orbit { to { rotate: 360deg; } }
    @keyframes engineering-pulse { 0%, 100% { scale: .85; opacity: .65; } 50% { scale: 1.2; opacity: 1; } }
    @media (max-width: 850px) { .container { width: min(100% - 2.5rem, 76rem); } .engineering__layout { grid-template-columns: 1fr; gap: 2rem; } .engineering__story { max-width: 42rem; } .systems-visual { width: min(100%, 38rem); margin-inline: auto; } }
    @media (max-width: 520px) { .container { width: min(100% - 2rem, 76rem); } .engineering { padding-top: 5.5rem; } .systems-visual { min-height: 23rem; } .systems-visual__node { min-width: 7.4rem; padding: .7rem .72rem; } .systems-visual__node--architecture, .systems-visual__node--operations { left: 0; } .systems-visual__node--delivery, .systems-visual__node--direction { right: 0; } .systems-visual__core { width: 6.8rem; height: 6.8rem; } .systems-visual__ring { width: 16rem; height: 16rem; } .systems-visual__ring--two { width: 12rem; height: 12rem; } .engineering__footer { flex-direction: column; gap: .55rem; } }
    @media (prefers-reduced-motion: reduce) { .engineering__backdrop span, .systems-visual__wires path, .systems-visual__node, .systems-visual__core-orbit, .systems-visual__pulse { animation: none; } }
  `,
})
export class EngineeringPerspectiveComponent { }

import { ChangeDetectionStrategy, Component } from '@angular/core';

import { RevealOnScrollDirective } from '../shared/directives/reveal-on-scroll.directive';
import { SectionHeadingComponent } from '../shared/components/section-heading/section-heading.component';

@Component({
  selector: 'landing-about',
  standalone: true,
  imports: [RevealOnScrollDirective, SectionHeadingComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="about section" id="about" aria-labelledby="about-title">
      <div class="container about__grid">
        <div class="about__wordmark" aria-hidden="true">ENVO</div>
        <div class="about__intro">
          <landing-section-heading
            headingId="about-title"
            eyebrow="About us"
            title="A technology company, grounded in engineering."
          />
        </div>
        <div class="about__story" landingReveal>
          <p class="about__identity">An independent technology company</p>
          <p class="about__lead">
            ENVO is a technology company focused on software engineering and the systems that help ambitious teams do their best work.
          </p>
          <p>
            Our approach starts with listening. By understanding your goals, people, and constraints, we can help choose the right path—from shaping an idea to building, improving, or supporting a digital product.
          </p>
          <p>
            From software architecture and digital systems to the ways projects and engineering work move forward, we look for clarity in the complexity—and build with care for the people who rely on the result.
          </p>
          <a class="text-link" href="#contact">Let's start a conversation <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="container about__principles" aria-label="Our approach">
        <div><span class="principle-number">01</span><span>Engineering before shortcuts</span></div>
        <div><span class="principle-number">02</span><span>Systems before silos</span></div>
        <div><span class="principle-number">03</span><span>People at the centre</span></div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .container { width: min(100% - 3rem, 76rem); margin-inline: auto; }
    .section { padding: clamp(5rem, 9vw, 8rem) 0; }
    .about { scroll-margin-top: 5rem; background: var(--landing-surface); }
    .about__grid { position: relative; display: grid; grid-template-columns: .92fr 1.08fr; gap: clamp(3rem, 8vw, 7rem); }
    .about__wordmark { position: absolute; top: -5.5rem; right: 0; color: var(--landing-about-watermark); font-size: clamp(4.5rem, 12vw, 10rem); font-weight: 750; letter-spacing: -.1em; line-height: 1; pointer-events: none; user-select: none; }
    .about__intro, .about__story { position: relative; z-index: 1; }
    .about__identity { margin: 0 0 .85rem !important; color: var(--landing-teal) !important; font-size: .7rem !important; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
    .about__intro { padding-top: .3rem; }
    .about__story { max-width: 39rem; }
    .about__story p { margin: 0 0 1rem; color: var(--landing-muted); font-size: .98rem; line-height: 1.85; }
    .about__story .about__lead { margin-bottom: 1.2rem; color: var(--landing-ink); font-size: 1.22rem; font-weight: 500; letter-spacing: -.02em; line-height: 1.65; }
    .text-link { display: inline-flex; align-items: center; gap: .6rem; margin-top: .7rem; color: var(--landing-accent); font-size: .88rem; font-weight: 650; text-decoration: none; }
    .text-link span { transition: transform .18s ease; }
    .text-link:hover span { transform: translateX(.2rem); }
    .about__principles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: clamp(3rem, 6vw, 5rem); padding-top: 1.25rem; border-top: 1px solid var(--landing-line); }
    .about__principles > div { display: flex; align-items: center; gap: .8rem; color: var(--landing-ink); font-size: .83rem; font-weight: 550; }
    .principle-number { color: var(--landing-teal); font-size: .72rem; font-weight: 700; letter-spacing: .04em; }
    @media (max-width: 760px) { .container { width: min(100% - 2.5rem, 76rem); } .about__grid { grid-template-columns: 1fr; gap: 2rem; } }
    @media (max-width: 520px) { .container { width: min(100% - 2rem, 76rem); } .about__principles { grid-template-columns: 1fr; gap: .9rem; } }
  `,
})
export class AboutComponent { }

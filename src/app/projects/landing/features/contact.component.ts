import { ChangeDetectionStrategy, Component } from '@angular/core';

import { CONTACT_EMAIL } from '../core/constants/landing-content';
import { LandingIconComponent } from '../shared/components/landing-icon/landing-icon.component';

@Component({
  selector: 'landing-contact',
  standalone: true,
  imports: [LandingIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="contact section" id="contact" aria-labelledby="contact-title">
      <div class="container contact__panel">
        <div class="contact__content">
          <p class="contact__eyebrow"><span></span> Let's make it happen</p>
          <h2 id="contact-title">Good engineering starts with a conversation.</h2>
          <p>Have a complex system, an engineering challenge, or a direction you want to explore? Let's talk.</p>
          @if (CONTACT_EMAIL) {
            <a class="button button--light" [href]="'mailto:' + CONTACT_EMAIL">
              Let's talk <landing-icon name="arrow-up-right" [size]="18" />
            </a>
          } @else {
            <span id="contact-details" class="contact__placeholder">Contact details will be available here soon.</span>
          }
        </div>
        <div class="contact__decoration" aria-hidden="true"><span class="contact__circle contact__circle--one"></span><span class="contact__circle contact__circle--two"></span><span class="contact__cross"><landing-icon name="sparkles" [size]="28" /></span><span class="contact__line contact__line--one"></span><span class="contact__line contact__line--two"></span><span class="contact__dot"></span></div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .container { width: min(100% - 3rem, 76rem); margin-inline: auto; }
    .section { padding: clamp(4.5rem, 8vw, 7rem) 0; }
    .contact { scroll-margin-top: 5rem; background: var(--landing-surface); }
    .contact__panel { position: relative; display: flex; min-height: 23rem; align-items: center; overflow: hidden; padding: clamp(2rem, 6vw, 5rem); border-radius: 1.1rem; background: var(--landing-contact); }
    .contact__content { position: relative; z-index: 2; max-width: 36rem; }
    .contact__eyebrow { display: flex; align-items: center; gap: .55rem; margin: 0 0 1rem; color: var(--landing-contact-eyebrow); font-size: .74rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }
    .contact__eyebrow span { width: .43rem; height: .43rem; border-radius: 50%; background: var(--landing-contact-teal); }
    h2 { margin: 0; color: white; font-size: clamp(2.25rem, 4.5vw, 3.8rem); font-weight: 600; letter-spacing: -.06em; line-height: 1.06; }
    .contact__content > p:not(.contact__eyebrow) { max-width: 30rem; margin: 1.1rem 0 1.6rem; color: var(--landing-contact-muted); font-size: 1rem; line-height: 1.75; }
    .button { display: inline-flex; min-height: 3rem; align-items: center; justify-content: center; gap: .6rem; padding: .75rem 1.1rem; border-radius: .55rem; font-size: .86rem; font-weight: 650; text-decoration: none; transition: transform .18s ease, background .18s ease; }
    .button--light { background: white; color: var(--landing-contact); }
    .button--light:hover { transform: translateY(-2px); background: var(--landing-contact-button-hover); }
    .button:focus-visible { outline: 3px solid var(--landing-focus); outline-offset: 3px; }
    .contact__placeholder { display: block; max-width: 22rem; margin-top: .65rem; color: var(--landing-contact-subtle); font-size: .68rem; }
    .contact__decoration { position: absolute; inset: 0 0 0 auto; width: 48%; }
    .contact__circle { position: absolute; top: 50%; right: 10%; width: 20rem; aspect-ratio: 1; transform: translateY(-50%); border: 1px solid var(--landing-contact-ring); border-radius: 50%; }
    .contact__circle--two { right: 16%; width: 14rem; border-color: var(--landing-contact-ring-inner); }
    .contact__cross { position: absolute; top: 18%; right: 25%; color: var(--landing-contact-teal); font-size: 2rem; }
    .contact__line { position: absolute; top: 50%; right: 10%; width: 20rem; height: 1px; transform: rotate(-38deg); background: var(--landing-contact-ring-inner); }
    .contact__line--two { transform: rotate(38deg); }
    .contact__dot { position: absolute; top: 26%; right: 13%; width: .55rem; height: .55rem; border-radius: 50%; background: var(--landing-contact-teal); box-shadow: 0 0 0 .4rem var(--landing-contact-ring-inner); }
    @media (max-width: 760px) { .container { width: min(100% - 2.5rem, 76rem); } .contact__decoration { right: -14%; opacity: .65; } }
    @media (max-width: 520px) { .container { width: min(100% - 2rem, 76rem); } .contact__panel { min-height: 25rem; align-items: flex-start; padding: 2.2rem 1.5rem; } .contact__content { max-width: 100%; } .contact__decoration { top: 45%; right: -17%; width: 70%; opacity: .45; } .contact__circle { width: 15rem; } .contact__circle--two { width: 10rem; } }
  `,
})
export class ContactComponent {
  protected readonly CONTACT_EMAIL = CONTACT_EMAIL;
}

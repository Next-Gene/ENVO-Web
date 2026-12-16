import { ChangeDetectionStrategy, Component } from '@angular/core';

import {
  COMPANY_DESCRIPTION,
  COMPANY_NAME,
  FOOTER_SERVICE_LINKS,
  NAVIGATION_ITEMS,
  SOCIAL_LINKS,
} from '../../../core/constants/landing-content';

@Component({
  selector: 'landing-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container footer__main">
        <div class="footer__brand-block">
          <a class="brand" href="#home" [attr.aria-label]="COMPANY_NAME + ' home'">
            <span class="brand__mark" aria-hidden="true">e</span>
            <span class="brand__name">{{ COMPANY_NAME }}<span class="brand__period">.</span></span>
          </a>
          <p>{{ COMPANY_DESCRIPTION }}</p>
        </div>

        <div class="footer__column">
          <h2>Explore</h2>
          @for (item of NAVIGATION_ITEMS; track item.href) {
            <a [href]="item.href">{{ item.label }}</a>
          }
        </div>

        <div class="footer__column">
          <h2>Services</h2>
          @for (item of FOOTER_SERVICE_LINKS; track item.label) {
            <a [href]="item.href">{{ item.label }}</a>
          }
        </div>

        <div class="footer__column footer__social">
          <h2>Find us</h2>
          @for (item of SOCIAL_LINKS; track item.label) {
            <span>{{ item.label }}</span>
          }
          <span class="footer__note">Add official social profile links here.</span>
        </div>
      </div>
      <div class="container footer__bottom">
        <p>© {{ currentYear }} {{ COMPANY_NAME }}. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  `,
  styles: `
    :host { display: block; }
    .container { width: min(100% - 3rem, 76rem); margin-inline: auto; }
    .footer { padding: 4.5rem 0 1.35rem; background: var(--landing-footer); color: var(--landing-footer-ink); }
    .footer__main { display: grid; grid-template-columns: minmax(14rem, 1.6fr) repeat(3, minmax(8rem, 1fr)); gap: 3rem; padding-bottom: 3.5rem; }
    .brand { display: inline-flex; align-items: center; gap: .65rem; color: white; text-decoration: none; }
    .brand__mark { display: grid; width: 2rem; height: 2rem; place-items: center; border-radius: .65rem; background: var(--landing-accent-bright); color: white; font-size: 1.5rem; font-weight: 700; line-height: 1; }
    .brand__name { font-size: 1.18rem; font-weight: 750; letter-spacing: -.055em; }
    .brand__period { color: var(--landing-accent-bright); }
    .footer__brand-block > p { max-width: 19rem; margin: 1.15rem 0 0; color: var(--landing-footer-muted); font-size: .9rem; line-height: 1.75; }
    .footer__column { display: flex; flex-direction: column; align-items: flex-start; gap: .75rem; }
    .footer__column h2 { margin: .15rem 0 .4rem; color: white; font-size: .85rem; font-weight: 650; }
    .footer__column a, .footer__column span { color: var(--landing-footer-muted); font-size: .82rem; line-height: 1.5; text-decoration: none; }
    .footer__column a:hover, .footer__bottom a:hover { color: white; }
    .footer__note { max-width: 13rem; color: var(--landing-footer-subtle) !important; font-size: .74rem !important; }
    .footer__bottom { display: flex; justify-content: space-between; gap: 1rem; padding-top: 1.25rem; border-top: 1px solid var(--landing-footer-line); }
    .footer__bottom p, .footer__bottom a { margin: 0; color: var(--landing-footer-subtle); font-size: .76rem; text-decoration: none; }
    @media (max-width: 760px) { .footer__main { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2.5rem 1.5rem; } .footer__brand-block { grid-column: 1 / -1; } }
    @media (max-width: 480px) { .container { width: min(100% - 2rem, 76rem); } .footer { padding-top: 3.5rem; } .footer__main { gap: 2rem 1rem; } .footer__bottom { flex-direction: column; } }
  `,
})
export class LandingFooterComponent {
  protected readonly COMPANY_NAME = COMPANY_NAME;
  protected readonly COMPANY_DESCRIPTION = COMPANY_DESCRIPTION;
  protected readonly NAVIGATION_ITEMS = NAVIGATION_ITEMS;
  protected readonly FOOTER_SERVICE_LINKS = FOOTER_SERVICE_LINKS;
  protected readonly SOCIAL_LINKS = SOCIAL_LINKS;
  protected readonly currentYear = new Date().getFullYear();
}

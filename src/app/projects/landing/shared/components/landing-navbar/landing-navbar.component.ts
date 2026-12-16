import { ChangeDetectionStrategy, Component } from '@angular/core';

import { COMPANY_NAME, NAVIGATION_ITEMS } from '../../../core/constants/landing-content';
import { LandingIconComponent } from '../landing-icon/landing-icon.component';

@Component({
  selector: 'landing-navbar',
  standalone: true,
  imports: [LandingIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#main-content">Skip to content</a>
    <header class="site-header">
      <nav class="navbar container" aria-label="Main navigation">
        <a class="brand" href="#home" [attr.aria-label]="COMPANY_NAME + ' home'" (click)="navigateTo($event, '#home')">
          <span class="brand__mark" aria-hidden="true">e</span>
          <span class="brand__name">{{ COMPANY_NAME }}<span class="brand__period">.</span></span>
        </a>

        <div id="mobile-navigation" class="navbar__links" [class.navbar__links--open]="menuOpen">
          @for (item of NAVIGATION_ITEMS; track item.href) {
            <a class="navbar__link" [href]="item.href" (click)="navigateTo($event, item.href)">{{ item.label }}</a>
          }
          <a class="button button--small navbar__mobile-cta" href="#contact" (click)="navigateTo($event, '#contact')">
            Let's talk <landing-icon name="arrow-up-right" [size]="16" />
          </a>
        </div>

        <a class="button button--small navbar__desktop-cta" href="#contact" (click)="navigateTo($event, '#contact')">
          Let's talk <landing-icon name="arrow-up-right" [size]="16" />
        </a>

        <button
          class="menu-toggle"
          type="button"
          [attr.aria-expanded]="menuOpen"
          aria-controls="mobile-navigation"
          [attr.aria-label]="menuOpen ? 'Close navigation menu' : 'Open navigation menu'"
          (click)="toggleMenu()"
        >
          <landing-icon [name]="menuOpen ? 'close' : 'menu'" [size]="22" />
        </button>
      </nav>
    </header>
  `,
  styles: `
    :host { display: block; height: 5rem; }
    .skip-link { position: fixed; z-index: 30; top: .75rem; left: .75rem; padding: .7rem 1rem; transform: translateY(-150%); border-radius: .5rem; background: var(--landing-ink); color: white; }
    .skip-link:focus { transform: translateY(0); }
    .site-header { position: fixed; z-index: 20; inset: 0 0 auto; border-bottom: 1px solid var(--landing-line); background: var(--landing-header); backdrop-filter: blur(14px); }
    .container { width: min(100% - 3rem, 76rem); margin-inline: auto; }
    .navbar { position: relative; display: flex; min-height: 5rem; align-items: center; justify-content: space-between; gap: 2rem; }
    .brand { display: inline-flex; align-items: center; gap: .65rem; color: var(--landing-ink); text-decoration: none; }
    .brand__mark { display: grid; width: 2rem; height: 2rem; place-items: center; border-radius: .65rem; background: var(--landing-accent); color: white; font-size: 1.5rem; font-weight: 700; line-height: 1; }
    .brand__name { font-size: 1.18rem; font-weight: 750; letter-spacing: -.055em; }
    .brand__period { color: var(--landing-accent); }
    .navbar__links { display: flex; align-items: center; gap: clamp(1rem, 2vw, 1.8rem); }
    .navbar__link { color: var(--landing-muted); font-size: .83rem; font-weight: 550; text-decoration: none; transition: color .18s ease; }
    .navbar__link:hover, .navbar__link:focus-visible { color: var(--landing-accent); }
    .button { display: inline-flex; min-height: 3.25rem; align-items: center; justify-content: center; gap: .6rem; padding: .8rem 1.2rem; border: 1px solid transparent; border-radius: .6rem; background: var(--landing-accent); color: white; font-size: .9rem; font-weight: 650; text-decoration: none; transition: background .18s ease, transform .18s ease, border-color .18s ease; }
    .button:hover { transform: translateY(-1px); background: var(--landing-accent-hover); }
    .button:focus-visible, .navbar__link:focus-visible, .menu-toggle:focus-visible { outline: 3px solid var(--landing-focus); outline-offset: 3px; }
    .button--small { min-height: 2.7rem; padding: .65rem .95rem; font-size: .82rem; }
    .navbar__mobile-cta, .menu-toggle { display: none; }
    @media (max-width: 850px) {
      :host { height: 4.5rem; }
      .navbar { min-height: 4.5rem; }
      .navbar__desktop-cta { margin-left: auto; }
      .menu-toggle { display: grid; width: 2.75rem; height: 2.75rem; place-items: center; border: 1px solid var(--landing-line); border-radius: .6rem; background: var(--landing-surface); color: var(--landing-ink); cursor: pointer; }
      .navbar__links { position: absolute; top: calc(100% + 1px); right: 0; left: 0; display: none; align-items: stretch; gap: 0; padding: .55rem 1.25rem 1.25rem; border: 1px solid var(--landing-line); border-top: 0; border-radius: 0 0 .9rem .9rem; background: var(--landing-surface); box-shadow: 0 16px 28px rgb(34 31 65 / 9%); }
      .navbar__links--open { display: flex; flex-direction: column; }
      .navbar__link { padding: .8rem .1rem; border-bottom: 1px solid var(--landing-line); }
      .navbar__mobile-cta { display: inline-flex; align-self: flex-start; margin-top: .9rem; }
    }
    @media (max-width: 480px) {
      .container { width: min(100% - 2rem, 76rem); }
      .navbar__desktop-cta { display: none; }
      .navbar__links { right: -1rem; left: -1rem; }
    }
    @media (prefers-reduced-motion: reduce) { *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; } }
  `,
})
export class LandingNavbarComponent {
  protected readonly COMPANY_NAME = COMPANY_NAME;
  protected readonly NAVIGATION_ITEMS = NAVIGATION_ITEMS;
  protected menuOpen = false;

  protected toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  protected closeMenu(): void {
    this.menuOpen = false;
  }

  protected navigateTo(event: MouseEvent, href: string): void {
    const target = document.getElementById(href.slice(1));
    if (!target) {
      this.closeMenu();
      return;
    }

    event.preventDefault();
    this.closeMenu();
    if (window.location.hash !== href) window.history.pushState(null, '', href);
    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  }
}

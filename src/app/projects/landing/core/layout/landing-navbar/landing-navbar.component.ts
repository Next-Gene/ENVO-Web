import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { COMPANY_NAME, NAVIGATION_ITEMS } from '../../constants/landing-content';
import { LandingIconComponent } from '../landing-icon/landing-icon.component';

@Component({
  selector: 'landing-navbar',
  standalone: true,
  imports: [LandingIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './landing-navbar.component.html',
  styleUrl: './landing-navbar.component.css',
})
export class LandingNavbarComponent {
  private readonly router = inject(Router, { optional: true });

  protected readonly COMPANY_NAME = COMPANY_NAME;
  protected readonly NAVIGATION_ITEMS = NAVIGATION_ITEMS;
  protected menuOpen = false;

  protected toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  protected closeMenu(): void {
    this.menuOpen = false;
  }

  protected navigateToPricing(event: MouseEvent): void {
    this.closeMenu();
    if (!this.router) return;
    event.preventDefault();
    void this.router.navigate(['/pricing']);
  }

  protected navigateTo(event: MouseEvent, href: string): void {
    this.closeMenu();
    const fragment = href.startsWith('#') ? href.slice(1) : href;
    const target = document.getElementById(fragment);

    if (!target) {
      if (this.router && href.startsWith('#')) {
        event.preventDefault();
        void this.router.navigate(['/'], { fragment });
      }
      return;
    }

    event.preventDefault();
    if (window.location.hash !== href) window.history.pushState(null, '', href);
    target.scrollIntoView({
      behavior: typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  }
}

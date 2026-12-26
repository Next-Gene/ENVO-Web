import { ChangeDetectionStrategy, Component } from '@angular/core';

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

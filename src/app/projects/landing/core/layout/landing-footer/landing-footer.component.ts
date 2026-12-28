import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { COMPANY_DESCRIPTION, COMPANY_NAME, CONTACT_EMAIL, GITHUB_URL } from '../../constants/landing-content';

@Component({
  selector: 'landing-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './landing-footer.component.html',
  styleUrl: './landing-footer.component.css',
})
export class LandingFooterComponent {
  private readonly router = inject(Router, { optional: true });

  protected readonly COMPANY_NAME = COMPANY_NAME;
  protected readonly COMPANY_DESCRIPTION = COMPANY_DESCRIPTION;
  protected readonly CONTACT_EMAIL = CONTACT_EMAIL;
  protected readonly GITHUB_URL = GITHUB_URL;
  protected readonly currentYear = new Date().getFullYear();

  protected navigateHome(event: MouseEvent): void {
    this.navigateSection(event, 'home');
  }

  protected navigateContact(event: MouseEvent): void {
    this.navigateSection(event, 'contact');
  }

  protected navigatePricing(event: MouseEvent): void {
    if (!this.router) return;
    event.preventDefault();
    void this.router.navigate(['/pricing']);
  }

  protected navigateSection(event: MouseEvent, sectionId: string): void {
    const target = document.getElementById(sectionId);
    if (!target) {
      if (this.router) {
        event.preventDefault();
        void this.router.navigate(['/'], { fragment: sectionId });
      }
      return;
    }

    event.preventDefault();
    target.scrollIntoView({
      behavior: typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  }
}

import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';

import { COMPANY_DESCRIPTION, COMPANY_NAME, CONTACT_EMAIL, GITHUB_URL } from '../../constants/landing-content';

@Component({
  selector: 'landing-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './landing-footer.component.html',
  styleUrl: './landing-footer.component.css',
})
export class LandingFooterComponent implements AfterViewInit, OnDestroy {
  private readonly router = inject(Router, { optional: true });
  private readonly zone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly COMPANY_NAME = COMPANY_NAME;
  protected readonly COMPANY_DESCRIPTION = COMPANY_DESCRIPTION;
  protected readonly CONTACT_EMAIL = CONTACT_EMAIL;
  protected readonly GITHUB_URL = GITHUB_URL;
  protected readonly currentYear = new Date().getFullYear();
  protected readonly showBackToTop = signal(false);

  private readonly handleScroll = (): void => this.updateBackToTopVisibility();

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.handleScroll, { passive: true });
      this.updateBackToTopVisibility();
    });
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    window.removeEventListener('scroll', this.handleScroll);
  }

  protected scrollToTop(event: Event): void {
    if (!isPlatformBrowser(this.platformId)) return;
    event.preventDefault();
    const reduceMotion = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  protected navigateHome(event: MouseEvent): void {
    this.navigateSection(event, 'home');
  }

  protected navigateContact(event: MouseEvent): void {
    this.navigateSection(event, 'contact');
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

  private updateBackToTopVisibility(): void {
    const shouldShow = window.scrollY > 280;
    if (shouldShow !== this.showBackToTop()) {
      this.showBackToTop.set(shouldShow);
    }
  }
}

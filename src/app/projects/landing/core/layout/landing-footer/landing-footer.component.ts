import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  inject,
  signal,
} from '@angular/core';

import {
  COMPANY_DESCRIPTION,
  COMPANY_NAME,
  FOOTER_SERVICE_LINKS,
  NAVIGATION_ITEMS,
  SOCIAL_LINKS,
} from '../../constants/landing-content';

@Component({
  selector: 'landing-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './landing-footer.component.html',
  styleUrl: './landing-footer.component.css',
})
export class LandingFooterComponent implements AfterViewInit, OnDestroy {
  private readonly zone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);

  @ViewChild('footerEl') private footerEl?: ElementRef<HTMLElement>;

  protected readonly COMPANY_NAME = COMPANY_NAME;
  protected readonly COMPANY_DESCRIPTION = COMPANY_DESCRIPTION;
  protected readonly NAVIGATION_ITEMS = NAVIGATION_ITEMS;
  protected readonly FOOTER_SERVICE_LINKS = FOOTER_SERVICE_LINKS;
  protected readonly SOCIAL_LINKS = SOCIAL_LINKS;
  protected readonly currentYear = new Date().getFullYear();
  protected readonly showFloatingBackToTop = signal(false);

  private footerInView = false;
  private observer?: IntersectionObserver;
  private readonly handleScroll = (): void => this.updateFloatingVisibility();

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.handleScroll, { passive: true });
      window.addEventListener('resize', this.handleScroll, { passive: true });

      if (typeof IntersectionObserver !== 'undefined' && this.footerEl) {
        this.observer = new IntersectionObserver(
          ([entry]) => {
            this.footerInView = entry.isIntersecting;
            this.updateFloatingVisibility();
          },
          { threshold: 0 },
        );
        this.observer.observe(this.footerEl.nativeElement);
      }

      this.updateFloatingVisibility();
    });
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    window.removeEventListener('scroll', this.handleScroll);
    window.removeEventListener('resize', this.handleScroll);
    this.observer?.disconnect();
  }

  protected scrollToTop(event: Event): void {
    if (!isPlatformBrowser(this.platformId)) return;
    event.preventDefault();
    const reduceMotion = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  private updateFloatingVisibility(): void {
    const footerRect = this.footerEl?.nativeElement.getBoundingClientRect();
    const isFooterVisible = this.footerInView || (footerRect ? footerRect.top < window.innerHeight && footerRect.bottom > 0 : false);
    const shouldShow = window.scrollY > 280 && !isFooterVisible;

    if (shouldShow === this.showFloatingBackToTop()) return;
    this.zone.run(() => this.showFloatingBackToTop.set(shouldShow));
  }
}

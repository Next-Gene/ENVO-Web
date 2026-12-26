import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  Renderer2,
  inject,
} from '@angular/core';

import { AboutComponent } from '../features/about/about.component';
import { ContactComponent } from '../features/contact/contact.component';
import { DirectionComponent } from '../features/direction/direction.component';
import { EngineeringPerspectiveComponent } from '../features/engineering-perspective/engineering-perspective.component';
import { PortfolioShowcaseComponent } from '../features/portfolio-showcase/portfolio-showcase.component';
import { ProductShowcaseComponent } from '../features/product-showcase/product-showcase.component';
import { HomeComponent } from '../features/home/home.component';
import { ProcessComponent } from '../features/process/process.component';
import { ServicesComponent } from '../features/services/services.component';
import { WhyUsComponent } from '../features/why-us/why-us.component';
import { LandingFooterComponent } from '../core/layout/landing-footer/landing-footer.component';
import { LandingNavbarComponent } from '../core/layout/landing-navbar/landing-navbar.component';

@Component({
  selector: 'envo-landing',
  standalone: true,
  imports: [
    LandingNavbarComponent,
    HomeComponent,
    AboutComponent,
    ServicesComponent,
    WhyUsComponent,
    EngineeringPerspectiveComponent,
    ProductShowcaseComponent,
    PortfolioShowcaseComponent,
    DirectionComponent,
    ProcessComponent,
    ContactComponent,
    LandingFooterComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css',
})
export class LandingComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly zone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);
  private scrollFrame = 0;
  protected activeSection = 'home';
  protected activeIndex = 0;
  protected readonly progressSections = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Expertise' },
    { id: 'why-us', label: 'Why ENVO' },
    { id: 'engineering', label: 'Engineering' },
    { id: 'product-showcase', label: 'Product' },
    { id: 'portfolio', label: 'ENVO Chat' },
    { id: 'direction', label: 'Direction' },
    { id: 'process', label: 'Process' },
    { id: 'contact', label: 'Contact' },
  ] as const;
  private readonly updateOnScroll = (): void => this.scheduleProgressUpdate();
  private readonly updateOnPointerMove = (event: PointerEvent): void => {
    if (event.pointerType === 'touch') return;
    const glow = this.host.nativeElement.querySelector<HTMLElement>('.site-pointer-glow');
    if (!glow) return;
    glow.style.setProperty('--pointer-x', `${event.clientX}px`);
    glow.style.setProperty('--pointer-y', `${event.clientY}px`);
    glow.style.opacity = '1';
  };
  private readonly hidePointerGlow = (): void => {
    const glow = this.host.nativeElement.querySelector<HTMLElement>('.site-pointer-glow');
    if (glow) glow.style.opacity = '0';
  };

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.updateOnScroll, { passive: true });
      window.addEventListener('resize', this.updateOnScroll, { passive: true });
      this.host.nativeElement.addEventListener('pointermove', this.updateOnPointerMove, { passive: true });
      this.host.nativeElement.addEventListener('pointerleave', this.hidePointerGlow, { passive: true });
      this.updateProgress();
    });
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    window.removeEventListener('scroll', this.updateOnScroll);
    window.removeEventListener('resize', this.updateOnScroll);
    this.host.nativeElement.removeEventListener('pointermove', this.updateOnPointerMove);
    this.host.nativeElement.removeEventListener('pointerleave', this.hidePointerGlow);
    if (this.scrollFrame) cancelAnimationFrame(this.scrollFrame);
  }

  private scheduleProgressUpdate(): void {
    if (this.scrollFrame) return;
    this.scrollFrame = requestAnimationFrame(() => {
      this.scrollFrame = 0;
      this.updateProgress();
    });
  }

  private updateProgress(): void {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    const fill = this.host.nativeElement.querySelector<HTMLElement>('.scroll-progress__fill');
    const track = this.host.nativeElement.querySelector<HTMLElement>('.scroll-progress');
    if (fill) this.renderer.setStyle(fill, 'transform', `scaleX(${percentage})`);
    if (track) {
      const value = String(Math.round(percentage * 100));
      this.renderer.setAttribute(track, 'aria-valuenow', value);
      this.renderer.setAttribute(track, 'aria-valuetext', `${value}% of page`);
    }

    const marker = window.innerHeight * .32;
    const sections = this.progressSections.map((section) => ({
      ...section,
      element: this.host.nativeElement.querySelector<HTMLElement>(`#${section.id}`),
    }));
    let current = sections[0];
    for (const section of sections) {
      if (section.element && section.element.getBoundingClientRect().top <= marker) current = section;
    }
    if (!current || current.id === this.activeSection) return;
    this.zone.run(() => {
      this.activeSection = current.id;
      this.activeIndex = this.progressSections.findIndex((section) => section.id === current.id);
    });
    this.host.nativeElement.querySelectorAll<HTMLElement>('.scroll-guide__step').forEach((link) => {
      if (link.getAttribute('href') === `#${current.id}`) this.renderer.setAttribute(link, 'aria-current', 'location');
      else this.renderer.removeAttribute(link, 'aria-current');
    });
  }
}

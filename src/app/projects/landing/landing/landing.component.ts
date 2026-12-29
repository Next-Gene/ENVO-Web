import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';

import { AboutComponent } from '../features/about/about.component';
import { ContactComponent } from '../features/contact/contact.component';
import { DirectionComponent } from '../features/direction/direction.component';
import { EngineeringPerspectiveComponent } from '../features/engineering-perspective/engineering-perspective.component';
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
    RouterLink,
    LandingNavbarComponent,
    HomeComponent,
    AboutComponent,
    ServicesComponent,
    WhyUsComponent,
    EngineeringPerspectiveComponent,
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
  private readonly zone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);
  private scrollFrame = 0;

  protected readonly activeSection = signal('home');
  protected readonly activeIndex = signal(0);
  protected readonly progressSections = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Expertise' },
    { id: 'why-us', label: 'Why ENVO' },
    { id: 'engineering', label: 'Engineering' },
    { id: 'direction', label: 'Direction' },
    { id: 'process', label: 'Process' },
    { id: 'contact', label: 'Contact' },
  ] as const;

  private readonly updateOnScroll = (): void => this.scheduleProgressUpdate();

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.updateOnScroll, { passive: true });
      window.addEventListener('resize', this.updateOnScroll, { passive: true });
      this.updateProgress();
    });
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    window.removeEventListener('scroll', this.updateOnScroll);
    window.removeEventListener('resize', this.updateOnScroll);
    if (this.scrollFrame) cancelAnimationFrame(this.scrollFrame);
  }

  protected scrollToSection(event: MouseEvent, sectionId: string): void {
    const target = this.host.nativeElement.querySelector<HTMLElement>(`#${sectionId}`) ?? document.getElementById(sectionId);
    if (!target) return;

    event.preventDefault();
    const index = this.progressSections.findIndex((section) => section.id === sectionId);
    if (index !== -1) {
      this.activeSection.set(sectionId);
      this.activeIndex.set(index);
    }

    const href = `#${sectionId}`;
    if (window.location.hash !== href) window.history.pushState(null, '', href);

    const reduceMotion = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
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
    const marker = window.innerHeight * 0.38;
    const sections = this.progressSections.map((section) => ({
      ...section,
      element: this.host.nativeElement.querySelector<HTMLElement>(`#${section.id}`),
    }));

    let current = sections[0];
    const nearBottom = maxScroll > 0 && window.scrollY >= maxScroll - 8;
    if (nearBottom) {
      current = sections[sections.length - 1];
    } else {
      for (const section of sections) {
        if (section.element && section.element.getBoundingClientRect().top <= marker) current = section;
      }
    }

    if (!current || current.id === this.activeSection()) return;
    const nextIndex = this.progressSections.findIndex((section) => section.id === current.id);
    this.activeSection.set(current.id);
    if (nextIndex !== -1) this.activeIndex.set(nextIndex);
  }
}

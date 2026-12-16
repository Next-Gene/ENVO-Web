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

import { AboutComponent } from './features/about.component';
import { ContactComponent } from './features/contact.component';
import { DirectionComponent } from './features/direction.component';
import { EngineeringPerspectiveComponent } from './features/engineering-perspective.component';
import { PortfolioShowcaseComponent } from './features/portfolio-showcase.component';
import { ProductShowcaseComponent } from './features/product-showcase.component';
import { HomeComponent } from './features/home.component';
import { ProcessComponent } from './features/process.component';
import { ServicesComponent } from './features/services.component';
import { WhyUsComponent } from './features/why-us.component';
import { LandingFooterComponent } from './shared/components/landing-footer/landing-footer.component';
import { LandingNavbarComponent } from './shared/components/landing-navbar/landing-navbar.component';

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
  template: `
    <div class="landing-page">
      <landing-navbar />
      <nav class="scroll-guide" aria-label="Page progress and section navigation">
        <span class="scroll-guide__label">Explore</span>
        <span class="scroll-guide__track" role="progressbar" aria-label="Page scroll progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="0% of page"><span class="scroll-guide__progress" aria-hidden="true"></span></span>
        @for (section of progressSections; track section.id) {
          <a class="scroll-guide__step" [href]="'#' + section.id" [attr.aria-label]="'Go to ' + section.label" [attr.aria-current]="section.id === activeSection ? 'location' : null">
            <span class="scroll-guide__dot" aria-hidden="true"></span>
            <span class="scroll-guide__name">{{ section.label }}</span>
          </a>
        }
        <span class="scroll-guide__count">{{ activeIndex < 9 ? '0' : '' }}{{ activeIndex + 1 }} <i>/</i> {{ progressSections.length }}</span>
      </nav>
      <div class="scroll-progress" role="progressbar" aria-label="Page scroll progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="0% of page"><span class="scroll-progress__fill"></span></div>
      <div class="site-pointer-glow" aria-hidden="true"></div>
      <main id="main-content">
        <landing-home />
        <landing-about />
        <landing-services />
        <landing-why-us />
        <landing-engineering-perspective />
        <landing-product-showcase />
        <landing-portfolio-showcase />
        <landing-direction />
        <landing-process />
        <landing-contact />
      </main>
      <landing-footer />
    </div>
  `,
  styles: `
    :host {
      --landing-accent: #5943df;
      --landing-accent-hover: #4732c6;
      --landing-accent-bright: #7765f0;
      --landing-accent-soft: #f0edff;
      --landing-teal: #009da9;
      --landing-teal-soft: #e4f7f6;
      --landing-ink: #201d32;
      --landing-muted: #666577;
      --landing-muted-light: #aaa9b7;
      --landing-line: #e9e7f0;
      --landing-line-strong: #dcd9e8;
      --landing-card-hover: #c9c2f3;
      --landing-focus: #16a9b0;
      --landing-header: rgb(255 255 255 / 94%);
      --landing-surface: #fff;
      --landing-subtle: #faf9fe;
      --landing-hero: #f7f6ff;
      --landing-hero-glow: rgb(82 210 202 / 8%);
      --landing-about-watermark: rgb(89 67 223 / 5%);
      --landing-art-ring: rgb(89 67 223 / 13%);
      --landing-art-halo: rgb(89 67 223 / 9%);
      --landing-map-line: rgb(89 67 223 / 24%);
      --landing-node: rgb(255 255 255 / 92%);
      --landing-node-line: rgb(89 67 223 / 16%);
      --landing-node-core: #4632bf;
      --landing-node-core-line: rgb(255 255 255 / 36%);
      --landing-node-core-ring: rgb(89 67 223 / 9%);
      --landing-node-core-muted: #d5d0ff;
      --landing-direction: #f4f2ff;
      --landing-direction-stamp: rgb(89 67 223 / 38%);
      --landing-direction-rule: rgb(89 67 223 / 15%);
      --landing-direction-band: #292541;
      --landing-direction-muted: #dedbea;
      --landing-process-line: #dcd9e9;
      --landing-process-node-border: #faf9fe;
      --landing-process-node-ring: #dedaf7;
      --landing-contact: #282440;
      --landing-contact-eyebrow: #c5bfff;
      --landing-contact-teal: #52d2ca;
      --landing-contact-muted: #d1cfdf;
      --landing-contact-subtle: #aaa7bd;
      --landing-contact-ring: rgb(255 255 255 / 12%);
      --landing-contact-ring-inner: rgb(255 255 255 / 8%);
      --landing-contact-button-hover: #efedff;
      --landing-engineering: #242139;
      --landing-engineering-ink: #fff;
      --landing-engineering-muted: #c7c4d9;
      --landing-engineering-grid: rgb(190 184 230 / 14%);
      --landing-engineering-glow: rgb(82 210 202 / 55%);
      --landing-engineering-ring: rgb(255 255 255 / 13%);
      --landing-engineering-wire: rgb(206 200 240 / 44%);
      --landing-engineering-node: rgb(46 43 72 / 94%);
      --landing-engineering-node-line: rgb(255 255 255 / 15%);
      --landing-engineering-dot-ring: rgb(82 210 202 / 16%);
      --landing-engineering-core: #4531bb;
      --landing-engineering-core-light: #6751de;
      --landing-engineering-core-line: rgb(255 255 255 / 45%);
      --landing-engineering-core-ring: rgb(143 126 242 / 12%);
      --landing-engineering-orbit: rgb(255 255 255 / 43%);
      --landing-engineering-pulse-ring: rgb(82 210 202 / 22%);
      --landing-engineering-rule: rgb(255 255 255 / 17%);
      --landing-footer: #211e34;
      --landing-footer-ink: #fff;
      --landing-footer-muted: #c2c0d0;
      --landing-footer-subtle: #9491a6;
      --landing-footer-line: rgb(255 255 255 / 12%);
      display: block;
      color: var(--landing-ink);
      font-family: Inter, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      font-size: 16px;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
    }

    :host *, :host *::before, :host *::after { box-sizing: border-box; }
    .landing-page { position: relative; isolation: isolate; min-height: 100vh; overflow: clip; background: var(--landing-surface); }
    .landing-page main { position: relative; z-index: 1; }
    .landing-page ::ng-deep .site-pointer-glow, .landing-page ::ng-deep .scroll-guide, .landing-page ::ng-deep .scroll-progress { z-index: 30; }
    .landing-page ::ng-deep .landing-reveal--ready { opacity: 1; translate: none; }
    .landing-page:has(#portfolio:hover) .scroll-guide, .landing-page:has(#portfolio:focus-within) .scroll-guide { opacity:0; visibility:hidden; }
    .scroll-guide { position: fixed; z-index: 19; top: 50%; right: clamp(.85rem, 2.4vw, 2.5rem); display: flex; width: 3rem; flex-direction: column; align-items: center; gap: .85rem; transform: translateY(-50%); color: var(--landing-muted); transition:opacity .2s ease,visibility .2s ease; }
    .scroll-guide__label, .scroll-guide__count { font-size: .57rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; writing-mode: vertical-rl; }
    .scroll-guide__count { color: var(--landing-accent); font-variant-numeric: tabular-nums; }
    .scroll-guide__count i { margin-block: .24rem; color: var(--landing-muted-light); font-style: normal; }
    .scroll-guide__track { position: absolute; top: 2.4rem; bottom: 2.4rem; left: 50%; width: 2px; overflow: hidden; border-radius: 2px; background: var(--landing-line-strong); }
    .scroll-guide__progress { position: absolute; inset: 0 0 auto; height: 100%; transform: scaleY(0); transform-origin: top; border-radius: inherit; background: linear-gradient(180deg, var(--landing-accent), var(--landing-teal)); transition: transform .18s linear; }
    .scroll-guide__step { position: relative; display: grid; width: 2rem; height: 1.45rem; place-items: center; color: inherit; text-decoration: none; }
    .scroll-guide__dot { width: .32rem; height: .32rem; border: 1px solid var(--landing-muted-light); border-radius: 50%; background: var(--landing-surface); transition: width .25s ease, height .25s ease, border-color .25s ease, background .25s ease, box-shadow .25s ease; }
    .scroll-guide__step[aria-current='location'] .scroll-guide__dot { width: .55rem; height: .55rem; border-color: var(--landing-accent); background: var(--landing-accent); box-shadow: 0 0 0 .25rem var(--landing-accent-soft), 0 0 1rem var(--landing-art-halo); animation: guide-pulse 2.8s ease-in-out infinite; }
    .scroll-guide__name { position: absolute; right: calc(100% + .6rem); padding: .35rem .55rem; transform: translateX(.3rem); border: 1px solid var(--landing-line); border-radius: .35rem; background: var(--landing-surface); color: var(--landing-ink); font-size: .68rem; white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity .18s ease, transform .18s ease; }
    .scroll-guide__step:hover .scroll-guide__name, .scroll-guide__step:focus-visible .scroll-guide__name, .scroll-guide__step[aria-current='location'] .scroll-guide__name { transform: translateX(0); opacity: 1; }
    .scroll-guide__step:focus-visible { outline: 2px solid var(--landing-focus); outline-offset: 2px; border-radius: 50%; }
    @keyframes guide-pulse { 0%, 100% { box-shadow: 0 0 0 .2rem var(--landing-accent-soft); } 50% { box-shadow: 0 0 0 .36rem var(--landing-accent-soft); } }
    @media (max-width: 850px) { .scroll-guide { top: auto; right: 0; bottom: max(.65rem, env(safe-area-inset-bottom)); left: 0; display: block; width: auto; height: 2px; transform: none; pointer-events: none; } .scroll-guide__label, .scroll-guide__step, .scroll-guide__count { display: none; } .scroll-guide__track { inset: 0; width: auto; height: 2px; border-radius: 0; } .scroll-guide__progress { transform: scaleX(0); transform-origin: left; } }
    @media (prefers-reduced-motion: reduce) { .scroll-guide__step[aria-current='location'] .scroll-guide__dot { animation: none; } .scroll-guide__progress, .scroll-guide__dot, .scroll-guide__name { transition-duration: .01ms; } }
    .scroll-progress { position: fixed; z-index: 25; right: 0; bottom: 0; left: 0; height: 3px; overflow: hidden; background: var(--landing-line-strong); pointer-events: none; }
    .scroll-progress__fill { display: block; width: 100%; height: 100%; transform: scaleX(0); transform-origin: left; background: linear-gradient(90deg, var(--landing-accent), var(--landing-teal)); transition: transform .12s linear; }
    .site-pointer-glow { position: fixed; z-index: 15; inset: 0; pointer-events: none; opacity: 0; background: radial-gradient(circle 250px at var(--pointer-x, -300px) var(--pointer-y, -300px), rgb(0 157 169 / 9%), rgb(89 67 223 / 5%) 42%, transparent 75%); transition: opacity .2s ease; }
    @media (hover: none), (pointer: coarse) { .site-pointer-glow { display: none; } }
    @media (prefers-reduced-motion: reduce) { .scroll-progress__fill, .site-pointer-glow { transition-duration: .01ms; } }
  `,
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

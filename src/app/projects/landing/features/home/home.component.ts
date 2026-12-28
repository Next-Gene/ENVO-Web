import { isPlatformBrowser } from '@angular/common';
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

import { LandingIconComponent } from '../../core/layout/landing-icon/landing-icon.component';
import { PortfolioShowcaseComponent } from '../portfolio-showcase/portfolio-showcase.component';
import { ProductShowcaseComponent } from '../product-showcase/product-showcase.component';

interface SpaceParticle {
  x: number;
  y: number;
  depth: number;
  radius: number;
  alpha: number;
  phase: number;
  drift: number;
}

@Component({
  selector: 'landing-home',
  standalone: true,
  imports: [LandingIconComponent, ProductShowcaseComponent, PortfolioShowcaseComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  protected readonly activeDevice = signal<'laptop' | 'mobile'>('laptop');
  protected readonly laptopPageIndex = signal(0);
  protected readonly mobilePageIndex = signal(0);

  protected readonly laptopPages = [
    'Project Management',
    'Chat Workspace',
    'GitHub Integration',
    'Developer Dashboard',
  ] as const;

  protected readonly mobilePages = [
    'Home',
    'Channel',
    'Direct',
    'Profile',
    'Inbox',
    'Settings',
    'Moderation',
    'Video',
  ] as const;

  protected selectDevice(device: 'laptop' | 'mobile'): void {
    this.activeDevice.set(device);
  }

  protected selectLaptopPage(index: number): void {
    this.laptopPageIndex.set(index);
  }

  protected selectMobilePage(index: number): void {
    this.mobilePageIndex.set(index);
  }
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);
  private canvas?: HTMLCanvasElement;
  private context?: CanvasRenderingContext2D;
  private particles: SpaceParticle[] = [];
  private frame = 0;
  private lastFrame = 0;
  private width = 0;
  private height = 0;
  private pixelRatio = 1;
  private pointer = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };
  private readonly pointerQuery = typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
  private scrollDepth = 0;
  private running = false;
  private readonly reducedMotion = typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  private resizeObserver?: ResizeObserver;
  private intersectionObserver?: IntersectionObserver;
  private artEl: HTMLElement | null = null;
  private sceneEl: HTMLElement | null = null;
  private hostBounds: DOMRect | null = null;
  private artBounds: DOMRect | null = null;
  private tiltFrame = 0;

  private readonly handlePointerMove = (event: PointerEvent): void => {
    if (!this.pointerQuery?.matches || event.pointerType === 'touch') return;
    const bounds = this.hostBounds ?? this.host.nativeElement.getBoundingClientRect();
    this.pointer.targetX = event.clientX - bounds.left;
    this.pointer.targetY = event.clientY - bounds.top;
    this.pointer.active = true;
    if (!this.artEl || !this.sceneEl || this.tiltFrame) return;
    const clientX = event.clientX;
    const clientY = event.clientY;
    this.tiltFrame = requestAnimationFrame(() => {
      this.tiltFrame = 0;
      if (!this.artEl || !this.sceneEl) return;
      const artBounds = this.artBounds ?? this.artEl.getBoundingClientRect();
      const horizontal = Math.max(-1, Math.min(1, ((clientX - artBounds.left) / Math.max(1, artBounds.width)) * 2 - 1));
      const vertical = Math.max(-1, Math.min(1, ((clientY - artBounds.top) / Math.max(1, artBounds.height)) * 2 - 1));
      this.sceneEl.style.setProperty('--scene-tilt-x', `${(-vertical * 3.5).toFixed(2)}deg`);
      this.sceneEl.style.setProperty('--scene-tilt-y', `${(horizontal * 4.5).toFixed(2)}deg`);
    });
  };
  private readonly handlePointerLeave = (): void => {
    this.pointer.active = false;
    if (this.tiltFrame) {
      cancelAnimationFrame(this.tiltFrame);
      this.tiltFrame = 0;
    }
    this.sceneEl?.style.setProperty('--scene-tilt-x', '0deg');
    this.sceneEl?.style.setProperty('--scene-tilt-y', '0deg');
  };
  private readonly handleScroll = (): void => {
    const bounds = this.host.nativeElement.getBoundingClientRect();
    this.scrollDepth = Math.max(0, Math.min(1, -bounds.top / Math.max(1, bounds.height)));
  };

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const canvas = this.host.nativeElement.querySelector<HTMLCanvasElement>('.hero__space');
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !context) return;
    this.canvas = canvas;
    this.context = context;
    this.artEl = this.host.nativeElement.querySelector<HTMLElement>('.hero-art');
    this.sceneEl = this.host.nativeElement.querySelector<HTMLElement>('.device-stage__scene');

    this.zone.runOutsideAngular(() => {
      if (typeof ResizeObserver !== 'undefined') {
        this.resizeObserver = new ResizeObserver(() => this.resizeScene());
        this.resizeObserver.observe(this.host.nativeElement);
      }
      this.host.nativeElement.addEventListener('pointermove', this.handlePointerMove, { passive: true });
      this.host.nativeElement.addEventListener('pointerleave', this.handlePointerLeave, { passive: true });
      window.addEventListener('scroll', this.handleScroll, { passive: true });
      if (typeof IntersectionObserver !== 'undefined') {
        this.intersectionObserver = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) this.startAnimation();
          else this.stopAnimation();
        }, { rootMargin: '120px' });
        this.intersectionObserver.observe(this.host.nativeElement);
      }
      this.resizeScene();
    });
  }

  ngOnDestroy(): void {
    this.stopAnimation();
    if (this.tiltFrame) cancelAnimationFrame(this.tiltFrame);
    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    this.host.nativeElement.removeEventListener('pointermove', this.handlePointerMove);
    this.host.nativeElement.removeEventListener('pointerleave', this.handlePointerLeave);
    if (isPlatformBrowser(this.platformId)) window.removeEventListener('scroll', this.handleScroll);
  }

  private resizeScene(): void {
    if (!this.canvas || !this.context) return;
    const bounds = this.host.nativeElement.getBoundingClientRect();
    this.hostBounds = bounds;
    this.artBounds = this.artEl ? this.artEl.getBoundingClientRect() : null;
    this.width = Math.max(1, bounds.width);
    this.height = Math.max(1, bounds.height);
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    this.canvas.width = Math.round(this.width * this.pixelRatio);
    this.canvas.height = Math.round(this.height * this.pixelRatio);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.context.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
    const mobile = typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 700px)').matches;
    const count = this.reducedMotion ? 26 : mobile ? 32 : Math.min(56, Math.round(this.width / 22));
    this.particles = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      depth: .2 + Math.random() * .8,
      radius: .45 + Math.random() * 1.5,
      alpha: .15 + Math.random() * .42,
      phase: Math.random() * Math.PI * 2,
      drift: .08 + Math.random() * .3,
    }));
    if (this.reducedMotion) this.drawScene(0);
  }

  private startAnimation(): void {
    if (this.running) return;
    this.running = true;
    if (this.reducedMotion) { this.drawScene(0); return; }
    this.frame = requestAnimationFrame(this.animate);
  }

  private readonly animate = (time: number): void => {
    if (!this.running) return;
    this.frame = requestAnimationFrame(this.animate);
    if (time - this.lastFrame < 30) return;
    const delta = Math.min(2, (time - this.lastFrame) / 16.67 || 1);
    this.lastFrame = time;
    this.drawScene(time * .001, delta);
  };

  private stopAnimation(): void {
    this.running = false;
    if (this.frame) cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  private drawScene(time: number, delta = 1): void {
    const context = this.context;
    if (!context) return;
    const { width, height } = this;
    context.clearRect(0, 0, width, height);
    const pointerEase = this.pointer.active ? .085 : .02;
    this.pointer.x += (this.pointer.targetX - this.pointer.x) * pointerEase;
    this.pointer.y += (this.pointer.targetY - this.pointer.y) * pointerEase;
    const parallaxX = this.pointer.active ? (this.pointer.x / width - .5) * 26 : 0;
    const parallaxY = this.pointer.active ? (this.pointer.y / height - .5) * 18 : 0;
    const scrollShift = this.scrollDepth * 46;
    const pointerInfluenceX = this.pointer.active ? this.pointer.x : -10000;
    const pointerInfluenceY = this.pointer.active ? this.pointer.y : -10000;
    const positions = this.particles.map((particle) => {
      if (!this.reducedMotion) {
        particle.y -= particle.drift * delta;
        if (particle.y < -4) particle.y = height + 3;
      }
      let x = particle.x + parallaxX * particle.depth;
      let y = particle.y + parallaxY * particle.depth + scrollShift * particle.depth;
      const dx = x - pointerInfluenceX;
      const dy = y - pointerInfluenceY;
      const distance = Math.hypot(dx, dy);
      if (distance < 130 && distance > .01) {
        const influence = (1 - distance / 130) * particle.depth * 18;
        x += (dx / distance) * influence;
        y += (dy / distance) * influence;
      }
      const twinkle = .72 + Math.sin(time * 1.2 + particle.phase) * .2;
      return { x, y, particle, opacity: particle.alpha * twinkle, glow: this.pointer.active && distance < 135 ? (1 - distance / 135) * .65 : 0 };
    });

    // Light, sparse links lend the nearby particle field a sense of spatial structure.
    if (this.pointer.active) {
      const nearby = positions.filter((point) => point.particle.depth > .45 && Math.hypot(point.x - this.pointer.x, point.y - this.pointer.y) < 135).slice(0, 14);
      for (let i = 0; i < nearby.length; i++) {
        for (let j = i + 1; j < nearby.length; j++) {
          const first = nearby[i];
          const second = nearby[j];
          const distance = Math.hypot(first.x - second.x, first.y - second.y);
          if (distance > 80) continue;
          context.beginPath();
          context.moveTo(first.x, first.y);
          context.lineTo(second.x, second.y);
          context.strokeStyle = `rgba(0, 157, 169, ${(1 - distance / 80) * .36})`;
          context.lineWidth = .85;
          context.stroke();
        }
      }
    } else {
      for (let i = 0; i < positions.length; i++) {
        const point = positions[i];
        for (let j = i + 1; j < positions.length; j++) {
          const other = positions[j];
          if (point.particle.depth < .72 || other.particle.depth < .72) continue;
          const distance = Math.hypot(point.x - other.x, point.y - other.y);
          if (distance > 78) continue;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(other.x, other.y);
          context.strokeStyle = `rgba(89, 67, 223, ${(1 - distance / 78) * .065})`;
          context.lineWidth = .5;
          context.stroke();
        }
      }
    }

    for (const point of positions) {
      context.beginPath();
      context.arc(point.x, point.y, point.particle.radius + point.glow * 1.4, 0, Math.PI * 2);
      context.fillStyle = point.glow > 0
        ? `rgba(0, 157, 169, ${Math.min(.85, point.opacity + point.glow)})`
        : `rgba(89, 67, 223, ${point.opacity})`;
      context.fill();
    }

    if (this.pointer.active) {
      const ripple = 32 + Math.sin(time * 2.4) * 3;
      context.beginPath();
      context.arc(this.pointer.x, this.pointer.y, ripple, 0, Math.PI * 2);
      context.strokeStyle = 'rgba(0, 157, 169, .24)';
      context.lineWidth = 1;
      context.stroke();

      context.beginPath();
      context.arc(this.pointer.x, this.pointer.y, 4, 0, Math.PI * 2);
      context.fillStyle = 'rgba(89, 67, 223, .45)';
      context.fill();
    }
  }
}

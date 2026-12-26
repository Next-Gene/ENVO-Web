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
} from '@angular/core';

import { LandingIconComponent } from '../../core/layout/landing-icon/landing-icon.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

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
  imports: [LandingIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements AfterViewInit, OnDestroy {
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
  private readonly handlePointerMove = (event: PointerEvent): void => {
    if (!this.pointerQuery?.matches || event.pointerType === 'touch') return;
    const bounds = this.host.nativeElement.getBoundingClientRect();
    this.pointer.targetX = event.clientX - bounds.left;
    this.pointer.targetY = event.clientY - bounds.top;
    this.pointer.active = true;
    const art = this.host.nativeElement.querySelector<HTMLElement>('.hero-art');
    const scene = this.host.nativeElement.querySelector<HTMLElement>('.hero-art__scene');
    if (!art || !scene) return;
    const artBounds = art.getBoundingClientRect();
    const horizontal = Math.max(-1, Math.min(1, (event.clientX - artBounds.left) / artBounds.width * 2 - 1));
    const vertical = Math.max(-1, Math.min(1, (event.clientY - artBounds.top) / artBounds.height * 2 - 1));
    scene.style.setProperty('--scene-tilt-x', `${(-vertical * 18).toFixed(2)}deg`);
    scene.style.setProperty('--scene-tilt-y', `${(horizontal * 22).toFixed(2)}deg`);
  };
  private readonly handlePointerLeave = (): void => {
    this.pointer.active = false;
    this.host.nativeElement.querySelector<HTMLElement>('.hero-art__scene')?.style.setProperty('--scene-tilt-x', '0deg');
    this.host.nativeElement.querySelector<HTMLElement>('.hero-art__scene')?.style.setProperty('--scene-tilt-y', '0deg');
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
    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    this.host.nativeElement.removeEventListener('pointermove', this.handlePointerMove);
    this.host.nativeElement.removeEventListener('pointerleave', this.handlePointerLeave);
    if (isPlatformBrowser(this.platformId)) window.removeEventListener('scroll', this.handleScroll);
  }

  private resizeScene(): void {
    if (!this.canvas || !this.context) return;
    const bounds = this.host.nativeElement.getBoundingClientRect();
    this.width = Math.max(1, bounds.width);
    this.height = Math.max(1, bounds.height);
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    this.canvas.width = Math.round(this.width * this.pixelRatio);
    this.canvas.height = Math.round(this.height * this.pixelRatio);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.context.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
    const mobile = typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 700px)').matches;
    const count = this.reducedMotion ? 34 : mobile ? 48 : Math.min(108, Math.round(this.width / 12));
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
    const pointerEase = this.pointer.active ? .055 : .018;
    this.pointer.x += (this.pointer.targetX - this.pointer.x) * pointerEase;
    this.pointer.y += (this.pointer.targetY - this.pointer.y) * pointerEase;
    const parallaxX = this.pointer.active ? (this.pointer.x / width - .5) * 28 : 0;
    const parallaxY = this.pointer.active ? (this.pointer.y / height - .5) * 20 : 0;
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
      if (distance < 155 && distance > .01) {
        const influence = (1 - distance / 155) * particle.depth * 17;
        x += (dx / distance) * influence;
        y += (dy / distance) * influence;
      }
      const twinkle = .72 + Math.sin(time * 1.2 + particle.phase) * .2;
      return { x, y, particle, opacity: particle.alpha * twinkle, glow: this.pointer.active && distance < 165 ? (1 - distance / 165) * .6 : 0 };
    });

    // Light, sparse links lend the nearby particle field a sense of spatial structure.
    if (this.pointer.active) {
      const nearby = positions.filter((point) => point.particle.depth > .55 && Math.hypot(point.x - this.pointer.x, point.y - this.pointer.y) < 170).slice(0, 15);
      for (let i = 0; i < nearby.length; i++) {
        for (let j = i + 1; j < nearby.length; j++) {
          const first = nearby[i];
          const second = nearby[j];
          const distance = Math.hypot(first.x - second.x, first.y - second.y);
          if (distance > 78) continue;
          context.beginPath();
          context.moveTo(first.x, first.y);
          context.lineTo(second.x, second.y);
          context.strokeStyle = `rgba(0, 157, 169, ${(1 - distance / 78) * .24})`;
          context.lineWidth = .7;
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
      context.arc(point.x, point.y, point.particle.radius + point.glow * 1.6, 0, Math.PI * 2);
      context.fillStyle = `rgba(89, 67, 223, ${Math.min(.82, point.opacity + point.glow)})`;
      context.shadowBlur = point.glow ? 10 : 0;
      context.shadowColor = 'rgba(82, 210, 202, .65)';
      context.fill();
      context.shadowBlur = 0;
    }

    if (this.pointer.active) {
      const aura = context.createRadialGradient(this.pointer.x, this.pointer.y, 0, this.pointer.x, this.pointer.y, 280);
      aura.addColorStop(0, 'rgba(0, 157, 169, .34)');
      aura.addColorStop(.42, 'rgba(89, 67, 223, .19)');
      aura.addColorStop(1, 'rgba(89, 67, 223, 0)');
      context.fillStyle = aura;
      context.fillRect(this.pointer.x - 280, this.pointer.y - 280, 560, 560);
    }
  }
}

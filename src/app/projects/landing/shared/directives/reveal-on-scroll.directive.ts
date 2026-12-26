import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Directive,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  Renderer2,
  inject,
} from '@angular/core';

@Directive({
  selector: '[landingReveal]',
  standalone: true,
  host: {
    class: 'landing-reveal',
  },
})
export class RevealOnScrollDirective implements AfterViewInit, OnDestroy {
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;
  private readonly revealPassedContent = (): void => {
    const bounds = this.elementRef.nativeElement.getBoundingClientRect();
    if (bounds.bottom > window.innerHeight * 0.9) return;
    this.renderer.addClass(this.elementRef.nativeElement, 'is-revealed');
    this.observer?.unobserve(this.elementRef.nativeElement);
    window.removeEventListener('scroll', this.revealPassedContent);
  };

  ngAfterViewInit(): void {
    if (
      !isPlatformBrowser(this.platformId) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.renderer.addClass(entry.target, 'is-revealed');
            observer.unobserve(entry.target);
            window.removeEventListener('scroll', this.revealPassedContent);
          }
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -7% 0px' },
    );
    this.observer = observer;

    this.renderer.addClass(this.elementRef.nativeElement, 'landing-reveal--ready');
    observer.observe(this.elementRef.nativeElement);
    window.addEventListener('scroll', this.revealPassedContent, { passive: true });
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.revealPassedContent);
    this.observer?.disconnect();
  }
}

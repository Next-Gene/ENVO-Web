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

import { LandingIconComponent } from '../shared/components/landing-icon/landing-icon.component';
import { RevealOnScrollDirective } from '../shared/directives/reveal-on-scroll.directive';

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
  template: `
    <section class="hero" id="home" aria-labelledby="hero-title">
      <div class="hero__backdrop" aria-hidden="true"></div>
      <canvas #spaceCanvas class="hero__space" aria-hidden="true"></canvas>
      <div class="hero__brand-reveal" aria-label="ENVO"><span class="hero__brand-word"><i>E</i><i>N</i><i>V</i><i>O</i></span><i class="hero__brand-rule"></i></div>
      <div class="container hero__layout">
        <div class="hero__copy">
          <p class="eyebrow"><span class="eyebrow__dot"></span> ENVO · Technology &amp; software engineering</p>
          <h1 id="hero-title">Engineering a clearer path through <span>complexity.</span></h1>
          <p class="hero__description">
            ENVO is a technology company focused on thoughtful software engineering, connected systems, and the way meaningful technical work moves forward.
          </p>
          <div class="hero__actions">
            <a class="button" href="#about">Meet ENVO <landing-icon name="arrow-right" [size]="18" /></a>
            <a class="button button--outline" href="#engineering">Our engineering perspective</a>
          </div>
          <div class="hero__note"><span class="hero__note-line"></span><span>Structure, clarity, and care in every decision.</span></div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="hero-art__scene">
            <div class="hero-art__halo"></div>
            <div class="system-map">
              <div class="system-map__orbit system-map__orbit--outer"></div>
              <div class="system-map__orbit system-map__orbit--inner"></div>
              <div class="system-map__track system-map__track--one"></div>
              <div class="system-map__track system-map__track--two"></div>
              <svg class="system-map__connections" viewBox="0 0 560 460" fill="none">
                <path d="M281 230 163 130M281 230l157-87M281 230l155 109M281 230l-133 112M163 130l-35 116M438 143l-39-85M436 339l-26 69M148 342l-31-76" />
                <path class="system-map__flow" d="M281 230 163 130M281 230l157-87M281 230l155 109M281 230l-133 112M163 130l-35 116M438 143l-39-85M436 339l-26 69M148 342l-31-76" />
              </svg>
              <span class="system-node system-node--core"><span>ENVO</span><small>people · systems · craft</small></span>
              <span class="system-node system-node--architecture"><landing-icon name="layers" [size]="19" /><span>Architecture</span></span>
              <span class="system-node system-node--operations"><landing-icon name="compass" [size]="19" /><span>Operations</span></span>
              <span class="system-node system-node--delivery"><landing-icon name="code" [size]="19" /><span>Delivery</span></span>
              <span class="system-node system-node--clarity"><landing-icon name="sparkles" [size]="19" /><span>Clarity</span></span>
              <span class="system-node__satellite system-node__satellite--one"></span>
              <span class="system-node__satellite system-node__satellite--two"></span>
            </div>
            <div class="hero-art__caption"><span class="hero-art__caption-mark"></span>Thoughtful engineering. Connected systems.</div>
          </div>
        </div>
      </div>
      <div class="container hero__bottom"><span>Engineering with purpose</span><span></span><span>Designed for your next step</span></div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .container { width: min(100% - 3rem, 76rem); margin-inline: auto; }
    .hero { position: relative; overflow: hidden; isolation: isolate; scroll-margin-top: 5rem; padding: clamp(5.5rem, 10vw, 8.6rem) 0 1.5rem; background: var(--landing-hero); }
    .hero__backdrop { position: absolute; z-index: -2; inset: 0; pointer-events: none; background: radial-gradient(ellipse at 80% 45%, var(--landing-art-halo), transparent 45%), radial-gradient(ellipse at 8% 2%, var(--landing-hero-glow), transparent 48%), linear-gradient(180deg, var(--landing-hero), rgb(247 246 255 / 78%) 78%, var(--landing-hero)); animation: nebula-breathe 14s ease-in-out infinite alternate; }
    .hero__space { position: absolute; z-index: 0; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    @media (hover: none), (pointer: coarse) { .hero__space { opacity: .68; } }
    .hero__brand-reveal { position: absolute; z-index: 1; top: clamp(1.45rem, 3.2vw, 2.75rem); left: 50%; display: flex; align-items: center; gap: .9rem; transform: translateX(-50%); color: var(--landing-accent); font-size: clamp(1.1rem, 2.2vw, 1.65rem); font-weight: 800; letter-spacing: .2em; opacity: 0; animation: brand-word-reveal 1.12s cubic-bezier(.16, 1, .3, 1) .12s both; }
    .hero__brand-word { display: flex; overflow: hidden; padding: .12em .04em .2em; clip-path: inset(0 100% 0 0); animation: brand-mask-reveal .9s cubic-bezier(.16, 1, .3, 1) .18s both; }
    .hero__brand-word i { display: block; font-style: normal; animation: brand-letter-arrive .7s cubic-bezier(.16, 1, .3, 1) both; }
    .hero__brand-word i:nth-child(1) { animation-delay: .22s; }
    .hero__brand-word i:nth-child(2) { animation-delay: .3s; }
    .hero__brand-word i:nth-child(3) { animation-delay: .38s; }
    .hero__brand-word i:nth-child(4) { animation-delay: .46s; }
    .hero__brand-rule { display: block; width: 2.4rem; height: 1px; transform: scaleX(0); transform-origin: left; background: var(--landing-teal); animation: brand-rule-reveal .65s ease .65s both; }
    .hero__copy { position: relative; z-index: 2; }
    .hero__copy > * { animation: hero-copy-enter .78s cubic-bezier(.2, .75, .25, 1) both; }
    .hero__copy .eyebrow { animation-delay: .42s; }
    .hero__copy h1 { animation-delay: .56s; }
    .hero__copy .hero__description { animation-delay: .72s; }
    .hero__copy .hero__actions { animation-delay: .86s; }
    .hero__copy .hero__note { animation-delay: 1s; }
    .hero__copy h1 span { display: inline-block; animation: headline-word 1s cubic-bezier(.16, 1, .3, 1) .7s both; }
    .hero__actions .button:first-child { animation: hero-copy-enter .72s cubic-bezier(.2, .75, .25, 1) .9s both; }
    .hero__actions .button:last-child { animation: hero-copy-enter .72s cubic-bezier(.2, .75, .25, 1) 1.04s both; }
    @keyframes brand-word-reveal { 0% { opacity: 0; translate: 0 .7rem; filter: blur(8px); } 100% { opacity: 1; translate: 0 0; filter: blur(0); } }
    @keyframes brand-mask-reveal { to { clip-path: inset(0 0 0 0); } }
    @keyframes brand-letter-arrive { 0% { opacity: .2; translate: 0 .42em; filter: blur(4px); } 100% { opacity: 1; translate: 0 0; filter: blur(0); } }
    @keyframes brand-rule-reveal { to { transform: scaleX(1); } }
    @keyframes nebula-breathe { 0% { background-position: 0 0, 0 0, 0 0; } 100% { background-position: 2% -1%, -2% 3%, 0 0; } }
    @keyframes hero-copy-enter { 0% { opacity: 0; translate: 0 1.25rem; filter: blur(5px); } 100% { opacity: 1; translate: 0 0; filter: blur(0); } }
    @keyframes headline-word { 0% { opacity: .25; transform: translateY(.35em) scale(.98); } 100% { opacity: 1; transform: translateY(0) scale(1); } }
    @media (prefers-reduced-motion: reduce) { .hero__backdrop, .hero__brand-reveal, .hero__brand-word, .hero__brand-word i, .hero__brand-rule, .hero__copy > *, .hero__copy h1 span, .hero__actions .button { animation: none !important; clip-path: none; opacity: 1; filter: none; transform: none; translate: none; } }
    .hero__layout { position: relative; z-index: 2; display: grid; min-height: 28rem; grid-template-columns: 1.05fr .95fr; align-items: center; gap: 3rem; }
    .hero__copy { position: relative; z-index: 2; max-width: 38rem; }
    .eyebrow { display: flex; align-items: center; gap: .6rem; margin: 0 0 1.35rem; color: var(--landing-accent); font-size: .76rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }
    .eyebrow__dot { width: .45rem; height: .45rem; border-radius: 50%; background: var(--landing-teal); box-shadow: 0 0 0 .25rem var(--landing-teal-soft); }
    h1 { max-width: 39rem; margin: 0; color: var(--landing-ink); font-size: clamp(3rem, 6vw, 5.4rem); font-weight: 600; letter-spacing: -.075em; line-height: .99; }
    h1 span { color: var(--landing-accent); }
    .hero__description { max-width: 34rem; margin: 1.5rem 0 0; color: var(--landing-muted); font-size: clamp(1rem, 1.5vw, 1.1rem); line-height: 1.8; }
    .hero__actions { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 2rem; }
    .button { display: inline-flex; min-height: 3.25rem; align-items: center; justify-content: center; gap: .6rem; padding: .8rem 1.2rem; border: 1px solid transparent; border-radius: .6rem; background: var(--landing-accent); color: white; font-size: .9rem; font-weight: 650; text-decoration: none; transition: background .18s ease, transform .18s ease; }
    .button:hover { transform: translateY(-1px); background: var(--landing-accent-hover); }
    .button--outline { border-color: var(--landing-line-strong); background: transparent; color: var(--landing-ink); }
    .button--outline:hover { border-color: var(--landing-accent); background: var(--landing-accent-soft); }
    .button:focus-visible { outline: 3px solid var(--landing-focus); outline-offset: 3px; }
    .hero__note { display: flex; align-items: center; gap: .7rem; margin-top: 2.4rem; color: var(--landing-muted); font-size: .79rem; }
    .hero__note-line { width: 2rem; height: 1px; background: var(--landing-teal); }
    .hero-art { position: relative; display: grid; min-height: 31rem; place-items: center; isolation: isolate; perspective: 75rem; }
    .hero-art__scene { position: absolute; inset: .5rem 0 0; transform-style: preserve-3d; transform: translateZ(0); animation: hero-scene-float 10s ease-in-out infinite; will-change: transform; }
    @media (hover: hover) and (pointer: fine) { .hero-art__scene { animation: none; transform: perspective(75rem) rotateX(var(--scene-tilt-x, 0deg)) rotateY(var(--scene-tilt-y, 0deg)); transition: transform .18s ease-out; } }
    .hero-art__scene::before { position: absolute; inset: 12% 9%; transform: translateZ(-6rem); border-radius: 50%; background: radial-gradient(ellipse, var(--landing-art-halo), transparent 68%); content: ''; }
    @supports (filter: blur(1px)) { .hero-art__scene::before { filter: blur(1.5rem); } }
    .hero-art__halo { position: absolute; z-index: -2; top: 50%; left: 50%; width: min(94%, 29rem); aspect-ratio: 1; transform: translate3d(-50%, -50%, -5rem); border: 1px solid var(--landing-art-ring); border-radius: 50%; background: radial-gradient(circle at 50% 48%, var(--landing-art-halo), transparent 70%); }
    .system-map { position: absolute; inset: 0; transform-style: preserve-3d; }
    .system-map__orbit { position: absolute; top: 50%; left: 50%; aspect-ratio: 1; border: 1px solid var(--landing-art-ring); border-radius: 50%; transform: translate3d(-50%, -50%, -2rem) rotateX(62deg) rotateZ(-24deg); backface-visibility: visible; }
    .system-map__orbit--outer { width: 26rem; animation: orbit-outer 28s linear infinite; }
    .system-map__orbit--inner { width: 18rem; transform: translate3d(-50%, -50%, -1rem) rotateX(62deg) rotateZ(31deg); animation: orbit-inner 21s linear infinite; }
    .system-map__track { position: absolute; top: 50%; left: 50%; width: 17rem; height: 17rem; border: 1px dashed var(--landing-art-ring); border-radius: 50%; transform: translate3d(-50%, -50%, -3rem) rotateX(68deg) rotateY(-28deg); animation: track-turn 34s linear infinite; }
    .system-map__track--two { width: 21rem; height: 21rem; transform: translate3d(-50%, -50%, -4rem) rotateX(26deg) rotateY(58deg) rotateZ(-31deg); animation-direction: reverse; animation-duration: 42s; }
    .system-map__connections { position: absolute; inset: 4% 0 0; width: 100%; height: 92%; overflow: visible; transform: translateZ(-1rem); }
    .system-map__connections path { stroke: var(--landing-map-line); stroke-width: 1.15; vector-effect: non-scaling-stroke; }
    .system-map__connections .system-map__flow { stroke: var(--landing-teal); stroke-dasharray: 2 16; stroke-linecap: round; animation: system-flow 9s linear infinite; }
    .system-node { position: absolute; z-index: 2; display: flex; min-width: 7.6rem; flex-direction: column; align-items: center; gap: .4rem; padding: .8rem .9rem; transform-style: preserve-3d; border: 1px solid var(--landing-node-line); border-radius: .75rem; background: var(--landing-node); box-shadow: 0 15px 34px rgb(40 32 88 / 10%); color: var(--landing-accent); font-size: .65rem; font-weight: 650; letter-spacing: .01em; animation: system-node-float 6s ease-in-out infinite; }
    .system-node--core { top: 38%; left: 38%; z-index: 4; width: 8.6rem; height: 8.6rem; justify-content: center; gap: .12rem; transform: translateZ(2.5rem); border: 1px solid var(--landing-node-core-line); border-radius: 50%; background: radial-gradient(circle at 34% 26%, #806ef1 0, #5943df 34%, #382394 100%); box-shadow: 0 0 0 1rem var(--landing-node-core-ring), 0 18px 45px rgb(57 43 150 / 22%), inset -1rem -1.3rem 2rem rgb(18 10 68 / 32%), inset .45rem .5rem 1rem rgb(255 255 255 / 20%); color: white; animation-delay: -1.8s; }
    .system-node--core::before { position: absolute; z-index: -1; inset: -.85rem; transform: translateZ(-.65rem); border: 1px solid var(--landing-art-ring); border-radius: 50%; box-shadow: 0 0 2rem var(--landing-art-halo); content: ''; }
    .system-node--core::after { position: absolute; inset: .55rem .8rem auto; height: 34%; transform: translateZ(1px); border-radius: 50%; background: linear-gradient(180deg, rgb(255 255 255 / 28%), transparent); content: ''; }
    .system-node--core > span, .system-node--core small { position: relative; z-index: 1; }
    .system-node--core > span { font-size: 1.45rem; font-weight: 750; letter-spacing: -.08em; }
    .system-node--core small { color: var(--landing-node-core-muted); font-size: .57rem; font-weight: 500; letter-spacing: .06em; text-transform: uppercase; }
    .system-node--architecture { top: 16%; left: 18%; transform: translateZ(2rem); animation-delay: -.9s; }
    .system-node--operations { top: 18%; right: 10%; transform: translateZ(3rem); animation-delay: -2.2s; }
    .system-node--delivery { right: 10%; bottom: 16%; transform: translateZ(2.6rem); animation-delay: -3.4s; }
    .system-node--clarity { bottom: 14%; left: 15%; transform: translateZ(3.2rem); animation-delay: -1.3s; }
    .system-node__satellite { position: absolute; z-index: 3; top: 50%; left: 50%; width: .65rem; height: .65rem; border: .15rem solid var(--landing-node); border-radius: 50%; background: var(--landing-teal); box-shadow: 0 0 0 .3rem var(--landing-teal-soft), 0 0 1rem var(--landing-teal); animation: satellite-orbit 13s linear infinite; }
    .system-node__satellite--one { --satellite-radius: 10.4rem; }
    .system-node__satellite--two { --satellite-radius: 8.1rem; background: var(--landing-accent-bright); box-shadow: 0 0 0 .3rem var(--landing-accent-soft), 0 0 1rem var(--landing-accent-bright); animation-delay: -6.5s; animation-duration: 9s; }
    .hero-art__caption { position: absolute; right: 0; bottom: .25rem; display: flex; align-items: center; gap: .5rem; color: var(--landing-muted); font-size: .68rem; letter-spacing: .015em; }
    .hero-art__caption-mark { width: 1.1rem; height: 1px; background: var(--landing-teal); }
    @keyframes hero-scene-float { 0%, 100% { transform: perspective(75rem) rotateX(calc(1deg + var(--scene-tilt-x, 0deg))) rotateY(calc(-2deg + var(--scene-tilt-y, 0deg))) translateY(0); } 50% { transform: perspective(75rem) rotateX(calc(-1deg + var(--scene-tilt-x, 0deg))) rotateY(calc(2deg + var(--scene-tilt-y, 0deg))) translateY(-.5rem); } }
    @keyframes system-node-float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -.38rem; } }
    @keyframes system-flow { to { stroke-dashoffset: -144; } }
    @keyframes satellite-pulse { 0%, 100% { scale: 1; opacity: .8; } 50% { scale: 1.18; opacity: 1; } }
    .hero__bottom { position: relative; z-index: 2; display: grid; grid-template-columns: 1fr 1fr 1fr; align-items: center; gap: 1rem; margin-top: clamp(3.5rem, 8vw, 6rem); padding-top: 1.2rem; border-top: 1px solid var(--landing-line); color: var(--landing-muted); font-size: .72rem; animation: hero-copy-enter .8s ease 1.1s both; }
    .hero__bottom span:last-child { text-align: right; }
    @media (max-width: 850px) { .hero__layout { grid-template-columns: 1fr; gap: 1rem; } .hero__copy { max-width: 42rem; } .hero-art { min-height: 29rem; width: min(100%, 34rem); margin-inline: auto; } .hero__bottom { margin-top: 2rem; } }
    @media (max-width: 520px) { .container { width: min(100% - 2rem, 76rem); } .hero { padding-top: 4rem; } h1 { font-size: clamp(2.75rem, 13vw, 4rem); } .hero__actions { align-items: stretch; flex-direction: column; } .hero__actions .button { width: 100%; } .hero-art { min-height: 23rem; margin-bottom: -1.3rem; } .system-map__orbit--outer { width: 20rem; } .system-map__orbit--inner { width: 14rem; } .system-map__track { width: 13rem; height: 13rem; } .system-map__track--two { width: 16rem; height: 16rem; } .system-node { min-width: 6.3rem; padding: .65rem .55rem; font-size: .58rem; } .system-node--core { top: 38%; left: 37%; width: 7.2rem; height: 7.2rem; } .system-node--core > span { font-size: 1.2rem; } .system-node--architecture { top: 17%; left: 6%; } .system-node--operations { top: 17%; right: 3%; } .system-node--delivery { right: 3%; bottom: 17%; } .system-node--clarity { bottom: 17%; left: 5%; } .hero-art__caption { right: .2rem; bottom: .1rem; font-size: .6rem; } .hero__bottom { grid-template-columns: 1fr 1fr; font-size: .65rem; } .hero__bottom span:nth-child(2) { display: none; } }
    @media (prefers-reduced-motion: reduce) { .hero-art__scene, .system-node, .system-map__connections .system-map__flow, .system-node__satellite, .hero__bottom { animation: none; } .hero-art__scene { transform: none; } *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; } }
  `,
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
  private readonly pointerQuery = typeof window !== 'undefined' ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
  private scrollDepth = 0;
  private running = false;
  private readonly reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
      this.resizeObserver = new ResizeObserver(() => this.resizeScene());
      this.resizeObserver.observe(this.host.nativeElement);
      this.host.nativeElement.addEventListener('pointermove', this.handlePointerMove, { passive: true });
      this.host.nativeElement.addEventListener('pointerleave', this.handlePointerLeave, { passive: true });
      window.addEventListener('scroll', this.handleScroll, { passive: true });
      this.intersectionObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) this.startAnimation();
        else this.stopAnimation();
      }, { rootMargin: '120px' });
      this.intersectionObserver.observe(this.host.nativeElement);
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
    const mobile = window.matchMedia('(max-width: 700px)').matches;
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

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandingFooterComponent } from './landing-footer.component';

describe('LandingFooterComponent', () => {
  let component: LandingFooterComponent;
  let fixture: ComponentFixture<LandingFooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingFooterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LandingFooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows floating back-to-top when scrolled past threshold and hides when footer is visible', () => {
    const host = fixture.nativeElement as HTMLElement;
    const fab = host.querySelector('.back-to-top-fab') as HTMLAnchorElement;
    const footer = host.querySelector('footer') as HTMLElement;

    expect(fab.classList.contains('is-visible')).toBe(false);

    Object.defineProperty(window, 'scrollY', { value: 400, configurable: true });
    Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true });
    footer.getBoundingClientRect = () => ({ top: 1000, bottom: 1300 } as DOMRect);
    window.dispatchEvent(new Event('scroll'));
    fixture.detectChanges();

    expect(fab.classList.contains('is-visible')).toBe(true);

    footer.getBoundingClientRect = () => ({ top: 700, bottom: 1000 } as DOMRect);
    window.dispatchEvent(new Event('scroll'));
    fixture.detectChanges();

    expect(fab.classList.contains('is-visible')).toBe(false);
  });
});

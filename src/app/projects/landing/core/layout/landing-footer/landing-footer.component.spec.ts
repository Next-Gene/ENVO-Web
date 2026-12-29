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

  it('shows floating back-to-top button after scrolling and centers copyright', () => {
    const host = fixture.nativeElement as HTMLElement;
    const fab = host.querySelector('.back-to-top-fab') as HTMLAnchorElement;
    expect(fab).toBeTruthy();
    expect(fab.classList.contains('is-visible')).toBe(false);

    Object.defineProperty(window, 'scrollY', { value: 400, configurable: true });
    window.dispatchEvent(new Event('scroll'));
    fixture.detectChanges();

    expect(fab.classList.contains('is-visible')).toBe(true);
    expect(host.querySelector('.footer__bottom')?.textContent).toContain('All rights reserved.');
  });
});

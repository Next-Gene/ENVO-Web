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

  it('does not render any back-to-top button and centers copyright', () => {
    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.back-to-top-fab')).toBeNull();
    expect(host.textContent).not.toContain('Back to top');
    expect(host.querySelector('.footer__bottom')?.textContent).toContain('All rights reserved.');
  });
});

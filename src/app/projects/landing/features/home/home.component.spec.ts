import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('switches between Laptop View and Mobile View', () => {
    const host = fixture.nativeElement as HTMLElement;
    const laptopEl = host.querySelector('.device-3d--laptop') as HTMLElement;
    const mobileEl = host.querySelector('.device-3d--mobile') as HTMLElement;
    const buttons = host.querySelectorAll('.device-toggle');

    expect(laptopEl.classList.contains('is-active')).toBe(true);
    expect(mobileEl.classList.contains('is-active')).toBe(false);

    (buttons[1] as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(laptopEl.classList.contains('is-active')).toBe(false);
    expect(mobileEl.classList.contains('is-active')).toBe(true);
  });
});

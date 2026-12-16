import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EngineeringPerspectiveComponent } from './engineering-perspective.component';

describe('EngineeringPerspectiveComponent', () => {
  let component: EngineeringPerspectiveComponent;
  let fixture: ComponentFixture<EngineeringPerspectiveComponent>;

  beforeEach(async () => {
    window.matchMedia ??= () => ({ matches: false }) as MediaQueryList;

    await TestBed.configureTestingModule({
      imports: [EngineeringPerspectiveComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EngineeringPerspectiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionHeadingComponent } from './section-heading.component';

describe('SectionHeadingComponent', () => {
  let component: SectionHeadingComponent;
  let fixture: ComponentFixture<SectionHeadingComponent>;

  beforeEach(async () => {
    window.matchMedia ??= () => ({ matches: false }) as MediaQueryList;

    await TestBed.configureTestingModule({
      imports: [SectionHeadingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SectionHeadingComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('title', 'Test heading');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

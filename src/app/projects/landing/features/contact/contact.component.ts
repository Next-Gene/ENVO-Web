import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { CONTACT_EMAIL } from '../../core/constants/landing-content';
import { LandingIconComponent } from '../../core/layout/landing-icon/landing-icon.component';

@Component({
  selector: 'landing-contact',
  standalone: true,
  imports: [ReactiveFormsModule, LandingIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);

  protected readonly CONTACT_EMAIL = CONTACT_EMAIL;
  protected readonly isSubmitting = signal(false);
  protected readonly submitState = signal<'idle' | 'error' | 'preview-submitted'>('idle');

  protected readonly subjectOptions = [
    'General Inquiry',
    'Technical Support',
    'Business Partnership',
    'Pricing Inquiry',
    'Other',
  ] as const;

  protected readonly contactForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected isFieldInvalid(field: 'fullName' | 'email' | 'subject' | 'message'): boolean {
    const control = this.contactForm.controls[field];
    return control.invalid && (control.dirty || control.touched);
  }

  protected onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.submitState.set('error');
      return;
    }

    this.isSubmitting.set(true);
    this.submitState.set('idle');

    setTimeout(() => {
      this.isSubmitting.set(false);
      this.submitState.set('preview-submitted');
    }, 350);
  }

  protected resetForm(): void {
    this.contactForm.reset();
    this.submitState.set('idle');
  }
}

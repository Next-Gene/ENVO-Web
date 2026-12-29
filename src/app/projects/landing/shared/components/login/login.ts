import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { LoginRequest } from '@landing/core/interfaces/auth';
import { extractIdentityErrorMessage, IdentityApiService } from '@landing/core/services/auth.service';

type LoginField = 'email' | 'password';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly identityApi = inject(IdentityApiService);

  readonly form = this.formBuilder.group({
    email: this.formBuilder.control('', [Validators.required, Validators.email]),
    password: this.formBuilder.control('', [Validators.required]),
    rememberMe: this.formBuilder.control(false),
  });

  showPassword = false;
  isSubmitting = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  fieldError(field: LoginField): string | null {
    const control = this.form.controls[field];
    if (control.pristine && !control.touched) {
      return null;
    }
    if (control.hasError('required')) {
      return 'This field is required.';
    }
    if (control.hasError('email')) {
      return 'Enter a valid work email address.';
    }
    return null;
  }

  onSubmit(): void {
    if (this.isSubmitting) {
      return;
    }

    const raw = this.form.getRawValue();
    this.form.patchValue({ email: raw.email.trim() });

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;
    this.successMessage = null;

    const value = this.form.getRawValue();
    const payload: LoginRequest = {
      email: value.email,
      password: value.password,
      deviceInfo: typeof navigator !== 'undefined' && navigator.userAgent ? navigator.userAgent : 'ENVO-Web',
    };

    // Login success payload is not specified yet; token extraction will be added once the contract is confirmed.
    this.identityApi.login(payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.successMessage = 'Signed in successfully.';
      },
      error: (error: unknown) => {
        this.isSubmitting = false;
        this.errorMessage = extractIdentityErrorMessage(error);
      },
    });
  }
}

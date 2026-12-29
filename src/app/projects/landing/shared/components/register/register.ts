import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';

import { RegisterRequest } from '@landing/core/interfaces/auth';
import { IdentityApiService, extractIdentityErrorMessage } from '@landing/core/services/auth.service';

type RegisterField = 'firstName' | 'lastName' | 'email' | 'password' | 'confirmPassword' | 'acceptTerms';

const nonBlank: ValidatorFn = (control: AbstractControl): ValidationErrors | null =>
  typeof control.value === 'string' && control.value.trim().length > 0 ? null : { required: true };

const hasUppercase: ValidatorFn = (control: AbstractControl): ValidationErrors | null =>
  /[A-Z]/.test(control.value ?? '') ? null : { uppercase: true };

const hasDigit: ValidatorFn = (control: AbstractControl): ValidationErrors | null =>
  /\d/.test(control.value ?? '') ? null : { digit: true };

const hasSpecialCharacter: ValidatorFn = (control: AbstractControl): ValidationErrors | null =>
  /[^A-Za-z0-9]/.test(control.value ?? '') ? null : { specialCharacter: true };

const passwordsMatch: ValidatorFn = (control: AbstractControl): ValidationErrors | null =>
  control.get('password')?.value === control.get('confirmPassword')?.value ? null : { passwordMismatch: true };

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly identityApi = inject(IdentityApiService);

  readonly form = this.formBuilder.group(
    {
      firstName: this.formBuilder.control('', [Validators.required, nonBlank]),
      lastName: this.formBuilder.control('', [Validators.required, nonBlank]),
      email: this.formBuilder.control('', [Validators.required, Validators.email]),
      password: this.formBuilder.control('', [
        Validators.required,
        Validators.minLength(8),
        hasUppercase,
        hasDigit,
        hasSpecialCharacter,
      ]),
      confirmPassword: this.formBuilder.control('', [Validators.required]),
      acceptTerms: this.formBuilder.control(false, [Validators.requiredTrue]),
    },
    { validators: [passwordsMatch] },
  );

  showPassword = false;
  showConfirmPassword = false;
  isSubmitting = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  fieldError(field: RegisterField): string | null {
    const control = this.form.controls[field];
    if (control.pristine && !control.touched) {
      return null;
    }
    if (field === 'confirmPassword' && this.form.hasError('passwordMismatch')) {
      return 'Passwords do not match.';
    }
    if (control.hasError('required')) {
      return field === 'acceptTerms' ? 'Please accept the terms to continue.' : 'This field is required.';
    }
    if (control.hasError('email')) {
      return 'Enter a valid work email address.';
    }
    if (field === 'password') {
      if (control.hasError('minlength')) {
        return 'Password must be at least 8 characters long.';
      }
      if (control.hasError('uppercase')) {
        return 'Password must contain at least one uppercase letter.';
      }
      if (control.hasError('digit')) {
        return 'Password must contain at least one digit.';
      }
      if (control.hasError('specialCharacter')) {
        return 'Password must contain at least one special character.';
      }
    }
    return null;
  }

  onSubmit(): void {
    if (this.isSubmitting) {
      return;
    }

    const raw = this.form.getRawValue();
    this.form.patchValue({
      firstName: raw.firstName.trim(),
      lastName: raw.lastName.trim(),
      email: raw.email.trim(),
    });

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;
    this.successMessage = null;

    const value = this.form.getRawValue();
    const payload: RegisterRequest = {
      firstName: value.firstName,
      lastName: value.lastName,
      email: value.email,
      password: value.password,
      confirmPassword: value.confirmPassword,
    };

    this.identityApi.register(payload).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.successMessage =
          response.data?.message ??
          response.message ??
          'Registration successful. Please check your email to verify your account.';
      },
      error: (error: unknown) => {
        this.isSubmitting = false;
        this.errorMessage = extractIdentityErrorMessage(error);
      },
    });
  }
}

import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { LoginRequest, ProblemDetails, RegisterRequest, RegisterResponse } from '../interfaces/auth';

const IDENTITY_BASE_URL = 'http://localhost:8080/api/v1/identity';

@Injectable({ providedIn: 'root' })
export class IdentityApiService {
  private readonly http = inject(HttpClient);

  register(payload: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(`${IDENTITY_BASE_URL}/register`, payload);
  }

  /** The login success payload contract is not specified yet, so it stays untyped. */
  login(payload: LoginRequest): Observable<unknown> {
    return this.http.post<unknown>(`${IDENTITY_BASE_URL}/login`, payload);
  }
}

export function extractIdentityErrorMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    const problem = error.error as ProblemDetails | null | undefined;

    if (problem && typeof problem === 'object') {
      if (problem.detail) {
        return problem.detail;
      }
      if (problem.message) {
        return problem.message;
      }
      if (problem.errors) {
        const messages = Object.values(problem.errors).flat().filter((message): message is string => Boolean(message));
        if (messages.length > 0) {
          return messages.join(' ');
        }
      }
    }
  }

  return 'Something went wrong. Please try again.';
}

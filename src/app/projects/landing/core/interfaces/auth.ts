/** Shared identity API contracts (Phase 1 auth pages; reused by Phase 3 AuthService). */

export interface RegisterRequest {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
}

export interface RegisterData {
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  message: string;
}

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  message: string;
  traceId: string;
  timestampUtc: string;
}

export type RegisterResponse = ApiEnvelope<RegisterData>;

export interface LoginRequest {
  email: string;
  password: string;
  deviceInfo: string;
}

/** RFC 7807 ProblemDetails as returned by the identity API on 400/401. */
export interface ProblemDetails {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  code?: string;
  traceId?: string;
  message?: string;
  errors?: Record<string, string[]>;
}

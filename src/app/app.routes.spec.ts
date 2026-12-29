import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { App } from './app';
import { routes } from './app.routes';
import { LandingComponent } from './projects/landing/landing/landing.component';
import { PricingComponent } from './projects/landing/features/pricing/pricing.component';
import { Login } from './projects/landing/shared/components/login/login';
import { Register } from './projects/landing/shared/components/register/register';

describe('App auth routing', () => {
  beforeEach(() => {
    window.matchMedia ??= () => ({ matches: false }) as MediaQueryList;

    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient()],
    });
  });

  it('still renders the landing page at / and pricing at /pricing', async () => {
    const rootHarness = await RouterTestingHarness.create('/');
    expect(rootHarness.routeDebugElement?.componentInstance).toBeInstanceOf(LandingComponent);

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient()],
    });

    const pricingHarness = await RouterTestingHarness.create('/pricing');
    expect(pricingHarness.routeDebugElement?.componentInstance).toBeInstanceOf(PricingComponent);
  });

  it('renders the login page at /login without redirecting to the landing page', async () => {
    const harness = await RouterTestingHarness.create('/login');

    expect(harness.routeDebugElement?.componentInstance).toBeInstanceOf(Login);
    expect(TestBed.inject(Router).url).toBe('/login');
  });

  it('renders the register page at /register without redirecting to the landing page', async () => {
    const harness = await RouterTestingHarness.create('/register');

    expect(harness.routeDebugElement?.componentInstance).toBeInstanceOf(Register);
    expect(TestBed.inject(Router).url).toBe('/register');
  });

  it('navigates from the login page to the register page using the create account link', async () => {
    const harness = await RouterTestingHarness.create('/login');
    const link = (harness.routeNativeElement as HTMLElement).querySelector<HTMLAnchorElement>('a[href="/register"]');

    expect(link).not.toBeNull();
    link!.click();
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/register');
    expect(harness.routeDebugElement?.componentInstance).toBeInstanceOf(Register);
  });

  it('navigates from the register page to the login page using the sign in link', async () => {
    const harness = await RouterTestingHarness.create('/register');
    const link = (harness.routeNativeElement as HTMLElement).querySelector<HTMLAnchorElement>('a[href="/login"]');

    expect(link).not.toBeNull();
    link!.click();
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/login');
    expect(harness.routeDebugElement?.componentInstance).toBeInstanceOf(Login);
  });

  it('exposes a working client-side login link on the landing page', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    await fixture.whenStable();
    fixture.detectChanges();

    const rootElement = fixture.nativeElement as HTMLElement;
    const loginLink = rootElement.querySelector<HTMLAnchorElement>('a[href="/login"]');
    expect(loginLink).not.toBeNull();

    loginLink!.click();
    await fixture.whenStable();

    expect(router.url).toBe('/login');
    expect(rootElement.querySelector('app-login')).not.toBeNull();
  });
});

import { Routes } from '@angular/router';

export const LANDING_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./landing/landing.component').then((m) => m.LandingComponent),
  },
  {
    path: 'pricing',
    loadComponent: () => import('./features/pricing/pricing.component').then((m) => m.PricingComponent),
  },
  {
    path: 'login',
    loadComponent: () => import('./shared/components/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    loadComponent: () => import('./shared/components/register/register').then((m) => m.Register),
  },
];

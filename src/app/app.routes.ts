import { Routes } from '@angular/router';

/** The 5 projects, linked together in one app (one domain, lazy loaded, no page reload). */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadChildren: () => import('./projects/landing/landing.routes').then((m) => m.LANDING_ROUTES),
  },
  {
    path: 'pricing',
    loadComponent: () => import('./projects/landing/features/pricing/pricing.component').then((m) => m.PricingComponent),
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./projects/dashboard/dashboard.routes').then((m) => m.DASHBOARD_ROUTES),
  },
  {
    path: 'github',
    loadChildren: () => import('./projects/github/github.routes').then((m) => m.GITHUB_ROUTES),
  },
  {
    path: 'slack',
    loadChildren: () => import('./projects/slack/slack.routes').then((m) => m.SLACK_ROUTES),
  },
  {
    path: 'jira',
    loadChildren: () => import('./projects/jira/jira.routes').then((m) => m.JIRA_ROUTES),
  },
  { path: '**', redirectTo: '' },
];

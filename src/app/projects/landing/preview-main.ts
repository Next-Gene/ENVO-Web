import '@angular/compiler';

import { bootstrapApplication } from '@angular/platform-browser';

import { LandingComponent } from './landing/landing.component';

bootstrapApplication(LandingComponent).catch((error: unknown) => {
  console.error('Unable to start the ENVO Landing preview.', error);
});

import '@angular/compiler';
import '../../../design-system/tokens/tokens.css';
import '../../../design-system/theme/scrollbar.css';
import '../../../design-system/ui/components.css';
import '../../../design-system/ui/sections.css';

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { RouterOutlet, provideRouter, withInMemoryScrolling } from '@angular/router';

import { LANDING_ROUTES } from './landing.routes';

@Component({
  selector: 'envo-landing',
  standalone: true,
  imports: [RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<router-outlet />',
})
class LandingPreviewShellComponent {}

bootstrapApplication(LandingPreviewShellComponent, {
  providers: [
    provideRouter(
      LANDING_ROUTES,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
  ],
}).catch((error: unknown) => {
  console.error('Unable to start the ENVO Landing preview.', error);
});

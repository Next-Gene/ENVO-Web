import { ChangeDetectionStrategy, Component } from '@angular/core';

import {
  COMPANY_DESCRIPTION,
  COMPANY_NAME,
  FOOTER_SERVICE_LINKS,
  NAVIGATION_ITEMS,
  SOCIAL_LINKS,
} from '../../constants/landing-content';

@Component({
  selector: 'landing-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './landing-footer.component.html',
  styleUrl: './landing-footer.component.css',
})
export class LandingFooterComponent {
  protected readonly COMPANY_NAME = COMPANY_NAME;
  protected readonly COMPANY_DESCRIPTION = COMPANY_DESCRIPTION;
  protected readonly NAVIGATION_ITEMS = NAVIGATION_ITEMS;
  protected readonly FOOTER_SERVICE_LINKS = FOOTER_SERVICE_LINKS;
  protected readonly SOCIAL_LINKS = SOCIAL_LINKS;
  protected readonly currentYear = new Date().getFullYear();
}

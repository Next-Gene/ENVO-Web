import { ChangeDetectionStrategy, Component } from '@angular/core';

import { CONTACT_EMAIL } from '../../core/constants/landing-content';
import { LandingIconComponent } from '../../core/layout/landing-icon/landing-icon.component';

@Component({
  selector: 'landing-contact',
  standalone: true,
  imports: [LandingIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  protected readonly CONTACT_EMAIL = CONTACT_EMAIL;
}

import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import type { LandingIconName } from '../../interfaces/landing-content.interface';

@Component({
  selector: 'landing-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './landing-icon.component.html',
  styleUrl: './landing-icon.component.css',
})
export class LandingIconComponent {
  @Input({ required: true }) name!: LandingIconName;
  @Input() size = 20;
}

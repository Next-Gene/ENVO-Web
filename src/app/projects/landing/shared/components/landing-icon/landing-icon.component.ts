import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import type { LandingIconName } from '../../../core/interfaces/landing-content.interface';

@Component({
  selector: 'landing-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.width]="size"
      [attr.height]="size"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      @switch (name) {
        @case ('code') {
          <path d="m8 8-4 4 4 4" /><path d="m16 8 4 4-4 4" /><path d="m14 4-4 16" />
        }
        @case ('globe') {
          <circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a15 15 0 0 1 0 18" /><path d="M12 3a15 15 0 0 0 0 18" />
        }
        @case ('mobile') {
          <rect x="6" y="2.5" width="12" height="19" rx="2" /><path d="M10 18.5h4" />
        }
        @case ('sparkles') {
          <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" />
        }
        @case ('cloud') {
          <path d="M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 8.8 4.6 4.6 0 0 0 7 18Z" />
        }
        @case ('compass') {
          <circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z" />
        }
        @case ('check') {
          <circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16.5 9" />
        }
        @case ('layers') {
          <path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5" /><path d="m3 16 9 5 9-5" />
        }
        @case ('chat') {
          <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 7.7 7.7 0 0 1-3.5-.8L4 20l1.8-4.4a7.5 7.5 0 1 1 14.2-4.1Z" /><path d="M8.5 11.5h7" /><path d="M8.5 14.5h4" />
        }
        @case ('arrow-right') {
          <path d="M4 12h15" /><path d="m13 6 6 6-6 6" />
        }
        @case ('arrow-up-right') {
          <path d="M7 17 17 7" /><path d="M8 7h9v9" />
        }
        @case ('menu') {
          <path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" />
        }
        @case ('close') {
          <path d="m6 6 12 12" /><path d="M18 6 6 18" />
        }
      }
    </svg>
  `,
})
export class LandingIconComponent {
  @Input({ required: true }) name!: LandingIconName;
  @Input() size = 20;
}

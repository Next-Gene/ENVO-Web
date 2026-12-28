import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { LandingFooterComponent } from '../../core/layout/landing-footer/landing-footer.component';
import { LandingIconComponent } from '../../core/layout/landing-icon/landing-icon.component';
import { LandingNavbarComponent } from '../../core/layout/landing-navbar/landing-navbar.component';

interface PricingPlan {
  readonly name: string;
  readonly tagline: string;
  readonly priceLabel: string;
  readonly priceNote: string;
  readonly ctaLabel: string;
  readonly recommended?: boolean;
  readonly features: readonly string[];
}

interface ComparisonRow {
  readonly capability: string;
  readonly starter: string;
  readonly team: string;
  readonly enterprise: string;
}

@Component({
  selector: 'landing-pricing',
  standalone: true,
  imports: [LandingNavbarComponent, LandingFooterComponent, LandingIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.css',
})
export class PricingComponent {
  private readonly router = inject(Router, { optional: true });

  protected readonly plans: readonly PricingPlan[] = [
    {
      name: 'Starter',
      tagline: 'For small teams exploring a unified project and communication workspace.',
      priceLabel: 'Pricing coming soon',
      priceNote: 'Details available upon inquiry',
      ctaLabel: 'Request early access',
      features: [
        'Project roadmaps & kanban boards',
        'Team channels & direct messages',
        'Connected repository activity view',
        'Core workspace navigation',
      ],
    },
    {
      name: 'Team',
      tagline: 'Designed for growing software teams aligning planning, code, and delivery.',
      priceLabel: 'Pricing coming soon',
      priceNote: 'Flexible per-team structure',
      ctaLabel: 'Talk to our team',
      recommended: true,
      features: [
        'Everything in Starter',
        'Developer insights dashboard',
        'Milestone & activity tracking',
        'GitHub pull request & check visibility',
        'Priority onboarding guidance',
      ],
    },
    {
      name: 'Enterprise',
      tagline: 'Tailored engineering systems and architecture support for larger organizations.',
      priceLabel: 'Custom',
      priceNote: 'Scoped to your organization',
      ctaLabel: 'Contact sales',
      features: [
        'Everything in Team',
        'Custom software architecture guidance',
        'Engineering operations alignment',
        'Dedicated technical direction',
      ],
    },
  ];

  protected readonly comparisonRows: readonly ComparisonRow[] = [
    { capability: 'Project Management & Kanban', starter: 'Included', team: 'Included', enterprise: 'Included' },
    { capability: 'Chat Workspace & Channels', starter: 'Included', team: 'Included', enterprise: 'Included' },
    { capability: 'GitHub Repository Integration', starter: 'Core view', team: 'Full activity', enterprise: 'Full activity' },
    { capability: 'Developer Dashboard & Insights', starter: '—', team: 'Included', enterprise: 'Included' },
    { capability: 'Technical & Architecture Support', starter: 'Standard', team: 'Guided', enterprise: 'Dedicated' },
  ];

  protected navigateToContact(event: MouseEvent): void {
    if (!this.router) return;
    event.preventDefault();
    void this.router.navigate(['/'], { fragment: 'contact' });
  }
}

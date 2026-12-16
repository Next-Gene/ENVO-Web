export type LandingIconName =
  | 'code'
  | 'globe'
  | 'mobile'
  | 'sparkles'
  | 'cloud'
  | 'compass'
  | 'check'
  | 'layers'
  | 'chat'
  | 'arrow-right'
  | 'arrow-up-right'
  | 'menu'
  | 'close';

export interface LandingNavigationItem {
  readonly label: string;
  readonly href: string;
}

export interface LandingService {
  readonly icon: LandingIconName;
  readonly title: string;
  readonly description: string;
}

export interface LandingValue {
  readonly icon: LandingIconName;
  readonly title: string;
  readonly description: string;
}

export interface LandingProcessStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

import type {
  LandingNavigationItem,
  LandingProcessStep,
  LandingService,
  LandingValue,
} from '../interfaces/landing-content.interface';

export const COMPANY_NAME = 'ENVO';

export const COMPANY_DESCRIPTION =
  'ENVO is a technology company focused on software engineering, connected systems, and thoughtful technical work.';

export const CONTACT_EMAIL = '';

export const NAVIGATION_ITEMS: readonly LandingNavigationItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About us', href: '#about' },
  { label: 'Expertise', href: '#services' },
  { label: 'Why us', href: '#why-us' },
  { label: 'Our approach', href: '#engineering' },
  { label: 'Product', href: '#product-showcase' },
  { label: 'ENVO Chat', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: readonly LandingService[] = [
  {
    icon: 'code',
    title: 'Software engineering',
    description:
      'Thoughtful software design and engineering grounded in the needs of real work.',
  },
  {
    icon: 'globe',
    title: 'Digital systems',
    description:
      'Connected digital systems shaped with care for how people and technology work together.',
  },
  {
    icon: 'mobile',
    title: 'Software architecture',
    description:
      'Clear technical foundations that make software easier to understand and evolve.',
  },
  {
    icon: 'sparkles',
    title: 'Engineering operations',
    description:
      'A systems view of the practices and processes behind engineering work.',
  },
  {
    icon: 'cloud',
    title: 'Project & workflow management',
    description:
      'Structured approaches to planning work, managing backlogs, and seeing progress.',
  },
  {
    icon: 'compass',
    title: 'Technical direction',
    description:
      'Thoughtful technical guidance for architecture, priorities, and the way forward.',
  },
];

export const COMPANY_VALUES: readonly LandingValue[] = [
  {
    icon: 'check',
    title: 'Quality by design',
    description:
      'We focus on considered engineering, maintainable foundations, and testing throughout delivery.',
  },
  {
    icon: 'layers',
    title: 'Built to evolve',
    description:
      'We shape solutions around your needs today, with room for your product to grow.',
  },
  {
    icon: 'code',
    title: 'Thoughtful expertise',
    description:
      'We bring practical technical thinking to each challenge and the tools that fit it.',
  },
  {
    icon: 'chat',
    title: 'Clear communication',
    description:
      'Open conversations and shared context help keep decisions and progress visible.',
  },
  {
    icon: 'arrow-right',
    title: 'A long-term outlook',
    description:
      'We aim to be a dependable partner as your priorities and product continue to change.',
  },
];

export const PROCESS_STEPS: readonly LandingProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We learn about your business, users, and the problem to solve.',
  },
  {
    number: '02',
    title: 'Planning',
    description: 'Together, we define priorities, scope, and an achievable direction.',
  },
  {
    number: '03',
    title: 'Development',
    description: 'We build in thoughtful steps and keep you involved as work progresses.',
  },
  {
    number: '04',
    title: 'Testing',
    description: 'We review functionality and quality against the agreed requirements.',
  },
  {
    number: '05',
    title: 'Delivery',
    description: 'We prepare your solution for handover and the next stage of its journey.',
  },
];

export const FOOTER_SERVICE_LINKS: readonly LandingNavigationItem[] = [
  { label: 'Software engineering', href: '#services' },
  { label: 'Digital systems', href: '#services' },
  { label: 'Software architecture', href: '#services' },
  { label: 'Engineering operations', href: '#services' },
];

export const SOCIAL_LINKS: readonly LandingNavigationItem[] = [
  { label: 'LinkedIn — add company profile URL', href: '#contact' },
  { label: 'GitHub — add company profile URL', href: '#contact' },
];

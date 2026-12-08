export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  title: 'Release Notes',
  description:
    'Release Notes by Steven Dunn — writing on platform engineering, CI/CD, cloud infrastructure, and developer tooling.',
  author: 'Steven Dunn',
  locale: 'en_US',
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Blog', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Resume', href: '/resume/' },
  { label: 'Contact', href: '/contact/' },
] as const;

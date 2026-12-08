export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  title: 'Release Notes',
  description:
    'Personal technical blog and profile — essays on software engineering, systems, and architecture.',
  author: 'Steven Dunn',
  locale: 'en_US',
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Blog', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Resume', href: '/resume/' },
  { label: 'Contact', href: '/contact/' },
] as const;

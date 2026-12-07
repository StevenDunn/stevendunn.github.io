export type ContactIcon = 'github' | 'linkedin' | 'email';

export interface ContactLink {
  id: ContactIcon;
  label: string;
  display: string;
  href: string;
  external: boolean;
}

export const CONTACT_INTRO =
  'The easiest way to reach me is by email for longer conversations, or through GitHub and LinkedIn for engineering work and professional inquiries. I keep this page static and form-free.';

export const CONTACT_LINKS: readonly ContactLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    display: 'github.com/StevenDunn',
    href: 'https://github.com/StevenDunn',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    display: 'linkedin.com/in/stevendunn',
    href: 'https://www.linkedin.com/in/stevendunn',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    display: 'hello@stevendunn.dev',
    href: 'mailto:hello@stevendunn.dev',
    external: false,
  },
] as const;

export function validateContactLinks(links: readonly ContactLink[]): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();

  for (const link of links) {
    if (seen.has(link.id)) {
      errors.push(`Duplicate contact id: ${link.id}`);
    }
    seen.add(link.id);

    if (!link.label.trim()) {
      errors.push(`Empty label for contact id: ${link.id}`);
    }
    if (!link.display.trim()) {
      errors.push(`Empty display value for contact id: ${link.id}`);
    }
    if (!/^(https:\/\/|mailto:)/i.test(link.href)) {
      errors.push(`Invalid protocol for ${link.id}: ${link.href}`);
    }
    if (link.href.startsWith('mailto:') && link.external) {
      errors.push(`Email link ${link.id} should not be marked external`);
    }
  }

  return errors;
}

export type ContactIcon = 'github' | 'linkedin' | 'x' | 'email';

export interface ContactLink {
  id: ContactIcon;
  label: string;
  display: string;
  href: string;
  external: boolean;
}

export const CONTACT_INTRO =
  'The easiest way to reach me is by email, especially for longer conversations, or through GitHub and LinkedIn for engineering work and professional inquiries. My X account is personal, though I try to keep it free of the worst sort of political, religious, and social commentary.';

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
    display: 'linkedin.com/in/stevenadunn',
    href: 'https://www.linkedin.com/in/stevenadunn',
    external: true,
  },
  {
    id: 'x',
    label: 'X',
    display: 'x.com/steven_a_dunn',
    href: 'https://x.com/steven_a_dunn',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    display: 'stevendunn@gmail.com',
    href: 'mailto:stevendunn@gmail.com',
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

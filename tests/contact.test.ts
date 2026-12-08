import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTACT_INTRO,
  CONTACT_LINKS,
  validateContactLinks,
  type ContactLink,
} from '../src/data/contact.ts';

describe('contact data', () => {
  it('provides a concise intro and valid GitHub, LinkedIn, X, and Email channels', () => {
    assert.ok(CONTACT_INTRO.length > 20, 'intro should be non-empty');
    assert.deepEqual(validateContactLinks(CONTACT_LINKS), []);

    const ids = CONTACT_LINKS.map((link) => link.id);
    assert.deepEqual(ids, ['github', 'linkedin', 'x', 'email']);

    const byId = Object.fromEntries(CONTACT_LINKS.map((link) => [link.id, link]));
    assert.equal(byId.linkedin.href, 'https://www.linkedin.com/in/stevenadunn');
    assert.equal(byId.x.href, 'https://x.com/steven_a_dunn');
    assert.equal(byId.email.href, 'mailto:stevendunn@gmail.com');
  });

  it('flags invalid protocols, duplicate ids, and misconfigured email links', () => {
    const invalid: ContactLink[] = [
      {
        id: 'github',
        label: 'GitHub',
        display: 'github.com/test',
        href: 'http://insecure.example.com',
        external: true,
      },
      {
        id: 'github',
        label: '',
        display: 'dup',
        href: 'mailto:test@example.com',
        external: true,
      },
    ];

    const errors = validateContactLinks(invalid);
    assert.equal(errors.length, 4);
  });
});

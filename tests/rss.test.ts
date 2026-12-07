import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildRssItems } from '../src/utils/rss.ts';
import type { BlogEntryLike } from '../src/utils/blog.ts';

describe('RSS feed builder', () => {
  it('excludes drafts, orders newest-first, normalizes categories, and respects BASE_URL', () => {
    const posts: BlogEntryLike[] = [
      {
        id: 'first',
        data: {
          title: 'First Post',
          date: new Date('2026-12-01T00:00:00Z'),
          description: 'Older published essay.',
          tags: ['DevOps'],
          draft: false,
        },
      },
      {
        id: '_style-guide',
        data: {
          title: 'Draft Style Guide',
          date: new Date('2026-12-09T00:00:00Z'),
          description: 'Should never appear in RSS.',
          tags: ['python'],
          draft: true,
        },
      },
      {
        id: 'second',
        data: {
          title: 'Second Post',
          date: new Date('2026-12-07T00:00:00Z'),
          description: 'Newer published essay.',
          tags: ['Architecture', 'Web'],
          draft: false,
        },
      },
    ];

    const rootItems = buildRssItems(posts, '/');
    assert.equal(rootItems.length, 2);
    assert.deepEqual(
      rootItems.map((item) => item.title),
      ['Second Post', 'First Post'],
    );
    assert.equal(rootItems[0].link, '/blog/second/');
    assert.deepEqual(rootItems[0].categories, ['architecture', 'web']);

    const subpathItems = buildRssItems(posts, '/github_blog/');
    assert.equal(subpathItems[1].link, '/github_blog/blog/first/');
  });
});

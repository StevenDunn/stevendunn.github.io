import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  buildTocHeadings,
  collectTags,
  estimateReadingTime,
  filterPostsByTag,
  filterVisiblePosts,
  formatPostDate,
  formatReadingTime,
  getAdjacentPosts,
  normalizeTag,
  sortPostsByDateDesc,
  type BlogEntryLike,
} from '../src/utils/blog.ts';

const samplePosts: BlogEntryLike[] = [
  {
    id: 'older-post',
    body: 'word '.repeat(440),
    data: {
      title: 'Older Post',
      date: new Date('2026-11-01T00:00:00Z'),
      description: 'First published post.',
      tags: ['Python', 'devops'],
      draft: false,
    },
  },
  {
    id: 'draft-post',
    body: 'draft body',
    data: {
      title: 'Draft Post',
      date: new Date('2026-12-08T00:00:00Z'),
      description: 'Unpublished draft.',
      tags: ['architecture'],
      draft: true,
    },
  },
  {
    id: 'newer-post',
    body: 'short post',
    data: {
      title: 'Newer Post',
      date: new Date('2026-12-07T00:00:00Z'),
      description: 'Most recent published post.',
      tags: ['DevOps', 'Architecture'],
      draft: false,
    },
  },
];

describe('blog utilities', () => {
  it('excludes drafts in production and includes them in dev mode', () => {
    const prod = filterVisiblePosts(samplePosts, false);
    assert.deepEqual(
      prod.map((p) => p.id),
      ['older-post', 'newer-post'],
    );

    const dev = filterVisiblePosts(samplePosts, true);
    assert.equal(dev.length, 3);
  });

  it('sorts posts newest-first with deterministic id tie-breaking', () => {
    const tied: BlogEntryLike[] = [
      { ...samplePosts[0], id: 'b-post', data: { ...samplePosts[0].data, date: new Date('2026-12-07T00:00:00Z') } },
      { ...samplePosts[0], id: 'a-post', data: { ...samplePosts[0].data, date: new Date('2026-12-07T00:00:00Z') } },
    ];
    assert.deepEqual(
      sortPostsByDateDesc(tied).map((p) => p.id),
      ['a-post', 'b-post'],
    );

    const sorted = sortPostsByDateDesc(filterVisiblePosts(samplePosts, false));
    assert.deepEqual(
      sorted.map((p) => p.id),
      ['newer-post', 'older-post'],
    );
  });

  it('formats dates in UTC as YYYY-MM-DD', () => {
    assert.equal(formatPostDate(new Date('2026-12-07T00:00:00.000Z')), '2026-12-07');
    assert.equal(formatPostDate(new Date('2026-01-05T00:00:00.000Z')), '2026-01-05');
  });

  it('estimates and formats reading time cleanly', () => {
    assert.equal(estimateReadingTime(''), 1);
    assert.equal(estimateReadingTime('word '.repeat(50)), 1);
    assert.equal(estimateReadingTime('word '.repeat(440)), 2);
    assert.equal(formatReadingTime(3), '3 min read');
  });

  it('normalizes, aggregates, and filters tags case-insensitively', () => {
    assert.equal(normalizeTag('  Web Dev  '), 'web-dev');

    const visible = filterVisiblePosts(samplePosts, false);
    assert.deepEqual(collectTags(visible), [
      { tag: 'devops', count: 2 },
      { tag: 'architecture', count: 1 },
      { tag: 'python', count: 1 },
    ]);

    const devopsPosts = filterPostsByTag(visible, 'DEVOPS');
    assert.equal(devopsPosts.length, 2);
  });

  it('computes previous (older) and next (newer) adjacent posts', () => {
    const sorted = sortPostsByDateDesc(samplePosts);
    assert.deepEqual(
      getAdjacentPosts(sorted, 'newer-post'),
      { previous: samplePosts[0], next: samplePosts[1] },
    );
    assert.equal(getAdjacentPosts(sorted, 'draft-post').next, null);
    assert.equal(getAdjacentPosts(sorted, 'older-post').previous, null);
    assert.deepEqual(getAdjacentPosts(sorted, 'missing'), { previous: null, next: null });
  });

  it('builds a Table of Contents only for posts with enough h2/h3 headings', () => {
    const headings = [
      { depth: 1, slug: 'title', text: 'Title' },
      { depth: 2, slug: 'one', text: 'One' },
      { depth: 3, slug: 'one-a', text: 'One A' },
      { depth: 2, slug: 'two', text: 'Two' },
      { depth: 4, slug: 'deep', text: 'Deep' },
    ];
    assert.deepEqual(
      buildTocHeadings(headings).map((h) => h.slug),
      ['one', 'one-a', 'two'],
    );
    assert.deepEqual(buildTocHeadings(headings.slice(0, 3)), []);
  });
});

describe('blog markdown frontmatter', () => {
  it('ensures every post in src/content/blog has required frontmatter and _style-guide is a draft', () => {
    const blogDir = resolve(import.meta.dirname, '..', 'src', 'content', 'blog');
    const files = readdirSync(blogDir).filter((f) => f.endsWith('.md'));
    assert.ok(files.includes('_style-guide.md'), '_style-guide.md draft post should exist');
    assert.ok(files.length >= 2, 'at least one published post and _style-guide.md should exist');

    for (const file of files) {
      const content = readFileSync(resolve(blogDir, file), 'utf8');
      const match = content.match(/^---\n([\s\S]*?)\n---/);
      assert.ok(match, `${file} must start with YAML frontmatter`);
      const fm = match[1];
      assert.match(fm, /^title:\s*.+/m, `${file} missing title`);
      assert.match(fm, /^date:\s*\d{4}-\d{2}-\d{2}/m, `${file} missing YYYY-MM-DD date`);
      assert.match(fm, /^description:\s*.+/m, `${file} missing description`);
      assert.match(fm, /^tags:\s*\[.*\]/m, `${file} missing tags array`);
      assert.match(fm, /^draft:\s*(true|false)/m, `${file} missing boolean draft field`);

      if (file === '_style-guide.md') {
        assert.match(fm, /^draft:\s*true$/m, '_style-guide.md must remain draft: true');
      }
    }
  });
});

export interface BlogFrontmatterLike {
  title: string;
  date: Date;
  description: string;
  tags: readonly string[];
  draft: boolean;
}

export interface BlogEntryLike {
  id: string;
  body?: string;
  data: BlogFrontmatterLike;
}

export interface MarkdownHeadingLike {
  depth: number;
  slug: string;
  text: string;
}

export interface TagCount {
  tag: string;
  count: number;
}

export interface AdjacentPosts<T> {
  previous: T | null;
  next: T | null;
}

/**
 * Excludes draft posts in production builds and RSS feeds while keeping them
 * visible during local development (`npm run dev`).
 */
export function filterVisiblePosts<T extends BlogEntryLike>(
  posts: readonly T[],
  includeDrafts: boolean,
): T[] {
  return posts.filter((post) => includeDrafts || !post.data.draft);
}

/**
 * Sorts posts reverse-chronologically (newest first) with deterministic tie-breaking.
 */
export function sortPostsByDateDesc<T extends BlogEntryLike>(posts: readonly T[]): T[] {
  return [...posts].sort((a, b) => {
    const diff = b.data.date.getTime() - a.data.date.getTime();
    if (diff !== 0) return diff;
    return a.id.localeCompare(b.id);
  });
}

/**
 * Formats a frontmatter date in UTC as YYYY-MM-DD so timezone offsets never shift dates.
 */
export function formatPostDate(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Estimates reading time in whole minutes (minimum 1 minute).
 */
export function estimateReadingTime(
  markdownBody: string | undefined,
  wordsPerMinute = 220,
): number {
  if (!markdownBody) return 1;

  const cleaned = markdownBody
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/[`~]/g, ' '))
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`|~-]/g, ' ');

  const words = cleaned
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / Math.max(1, wordsPerMinute)));
}

export function formatReadingTime(minutes: number): string {
  return `${Math.max(1, Math.round(minutes))} min read`;
}

export function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase().replace(/\s+/g, '-');
}

/**
 * Collects unique normalized tags with counts, ordered by count desc then name asc.
 */
export function collectTags(posts: readonly BlogEntryLike[]): TagCount[] {
  const counts = new Map<string, number>();

  for (const post of posts) {
    const seenOnPost = new Set<string>();
    for (const rawTag of post.data.tags) {
      const normalized = normalizeTag(rawTag);
      if (!normalized || seenOnPost.has(normalized)) continue;
      seenOnPost.add(normalized);
      counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
    }
  }

  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function filterPostsByTag<T extends BlogEntryLike>(
  posts: readonly T[],
  tag: string,
): T[] {
  const target = normalizeTag(tag);
  return posts.filter((post) =>
    post.data.tags.some((rawTag) => normalizeTag(rawTag) === target),
  );
}

/**
 * Given posts sorted newest-first, returns the chronologically previous (older)
 * and next (newer) posts relative to `currentId`.
 */
export function getAdjacentPosts<T extends BlogEntryLike>(
  sortedDescPosts: readonly T[],
  currentId: string,
): AdjacentPosts<T> {
  const index = sortedDescPosts.findIndex((post) => post.id === currentId);
  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    next: index > 0 ? sortedDescPosts[index - 1] : null,
    previous: index < sortedDescPosts.length - 1 ? sortedDescPosts[index + 1] : null,
  };
}

/**
 * Builds a Table of Contents from h2/h3 headings for longer posts.
 * Returns an empty array when fewer than `minHeadings` headings are present.
 */
export function buildTocHeadings(
  headings: readonly MarkdownHeadingLike[],
  minHeadings = 3,
): MarkdownHeadingLike[] {
  const filtered = headings.filter((h) => h.depth === 2 || h.depth === 3);
  return filtered.length >= minHeadings ? filtered : [];
}

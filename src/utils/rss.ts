import {
  filterVisiblePosts,
  normalizeTag,
  sortPostsByDateDesc,
  type BlogEntryLike,
} from './blog.ts';
import { withBase } from './paths.ts';

export interface RssFeedItem {
  title: string;
  pubDate: Date;
  description: string;
  link: string;
  categories: string[];
}

/**
 * Builds RSS feed items strictly excluding drafts, ordered newest-first,
 * with links respecting the configured BASE_URL.
 */
export function buildRssItems(
  posts: readonly BlogEntryLike[],
  base: string = import.meta.env?.BASE_URL ?? '/',
): RssFeedItem[] {
  const published = sortPostsByDateDesc(filterVisiblePosts(posts, false));

  return published.map((post) => ({
    title: post.data.title,
    pubDate: post.data.date,
    description: post.data.description,
    link: withBase(`blog/${post.id}/`, base),
    categories: post.data.tags.map(normalizeTag),
  }));
}

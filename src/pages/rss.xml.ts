import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
import { buildRssItems } from '../utils/rss';

export async function GET(context: APIContext) {
  const allPosts = await getCollection('blog');
  const items = buildRssItems(allPosts, import.meta.env.BASE_URL);

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? 'https://stevendunn.github.io',
    items,
  });
}

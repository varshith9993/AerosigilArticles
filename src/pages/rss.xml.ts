import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

export async function GET(context: APIContext) {
  const articles = (await getCollection('articles')).sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
  );

  return rss({
    title: 'Aerosigil',
    description:
      'Independent digital broadsheet led by current affairs alongside India, world politics, markets, AI, climate, science, health, and culture.',
    site: context.site ?? 'https://aerosigil.com',
    items: articles.map((article) => ({
      title: article.data.title,
      pubDate: article.data.pubDate,
      description: article.data.description,
      link: `/articles/${article.slug}/`,
      categories: [article.data.category, ...article.data.tags],
    })),
    customData: '<language>en-us</language>',
  });
}

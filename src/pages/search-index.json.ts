import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getCategoryLabel, formatPubDate, formatReadingTime } from '../lib/categories';

export const GET: APIRoute = async () => {
  const articles = (await getCollection('articles')).sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
  );

  const index = articles.map((article) => ({
    slug: article.slug,
    title: article.data.title,
    description: article.data.description,
    category: article.data.category,
    categoryLabel: getCategoryLabel(article.data.category),
    pubDate: formatPubDate(article.data.pubDate),
    readingTime: formatReadingTime(article.data.readingTime),
    tags: article.data.tags,
  }));

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};

import { defineCollection, z } from 'astro:content';
import { CATEGORIES } from '../lib/categories';

export { CATEGORIES };

const articlesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(CATEGORIES),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Aerosigil Editorial Desk'),
    heroImage: z.string(),
    heroAlt: z.string(),
    heroCaption: z.string(),
    heroCredit: z.string(),
    youtubeId: z.string(),
    youtubeTitle: z.string(),
    readingTime: z.union([z.number(), z.string()]),
    featured: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    layoutStyle: z.enum(['feature', 'briefing', 'analysis', 'explainer']).default('feature'),
    videoPlacement: z.enum(['top', 'mid', 'bottom']).default('mid'),
    keyPoints: z.array(z.string()).default([]),
    sources: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url(),
        })
      )
      .default([]),
  }),
});

export const collections = {
  articles: articlesCollection,
};

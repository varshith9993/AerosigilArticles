import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aerosigil.com',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/search/') &&
        !page.endsWith('/sitemap/') &&
        !page.endsWith('/404/'),
    }),
  ],
  trailingSlash: 'always',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});

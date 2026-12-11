import { copyFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hemantnigam.dev',
  integrations: [
    sitemap(),
    {
      name: 'legacy-sitemap-url',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          // Preserve the address advertised by the previous robots.txt.
          await copyFile(new URL('sitemap-index.xml', dir), new URL('sitemap.xml', dir));
        },
      },
    },
  ],
  // The single-page portfolio can render without a separate CSS request.
  build: { inlineStylesheets: 'always' },
  // Keep animation-timeline separate for browsers that only support the longhand.
  vite: { build: { cssMinify: false } },
});

// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Set this to your deployed site URL — used for canonical URLs and the sitemap.
  site: 'https://example.com',
  trailingSlash: 'never',
  integrations: [mdx(), sitemap()],
  vite: {
    // Cast: @tailwindcss/vite and Astro's bundled Vite may resolve to
    // slightly different Vite type versions. The plugin works at runtime.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
  build: {
    inlineStylesheets: 'auto',
  },
});

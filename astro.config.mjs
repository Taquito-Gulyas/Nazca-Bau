// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // TODO: set the real domain once the site is deployed (needed for sitemap/canonical URLs)
  // site: 'https://example.com',
  i18n: {
    defaultLocale: 'hu',
    locales: ['hu', 'en'],
    routing: { prefixDefaultLocale: false }, // hu at "/", en at "/en/"
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

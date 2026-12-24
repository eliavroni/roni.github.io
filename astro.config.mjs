import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://roni.eliav.dk',
  integrations: [sitemap({ filter: (page) => !page.includes('/cards-r8k2m4') && !page.includes('/c/') })],
});

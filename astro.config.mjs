import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.conciergehealthexperts.com',
  integrations: [sitemap()],
  output: 'static',
  devToolbar: { enabled: false },
});

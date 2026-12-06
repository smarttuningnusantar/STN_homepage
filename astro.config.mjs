// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.smarttuningnusantara.or.id',
  integrations: [sitemap()],
  output: 'static',
});


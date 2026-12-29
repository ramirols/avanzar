// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const siteUrl = process.env.SITE_URL?.trim() || 'https://avanzar.velyonsoft.com/';
const indexEnabled = process.env.PUBLIC_INDEX_SITE === 'true';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  integrations: indexEnabled ? [sitemap()] : [],
  vite: {
    plugins: [tailwindcss()],
  },
});

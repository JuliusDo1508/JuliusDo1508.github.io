import {defineConfig} from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://juliusdo1508.github.io',
  output: 'static',
  devToolbar: {enabled: false},
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  vite: { build: { assetsInlineLimit: 2048 } }
});

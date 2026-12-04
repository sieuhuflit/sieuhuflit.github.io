// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import callouts from './src/plugins/callouts.mjs';

export default defineConfig({
  site: 'https://sieuhuflit.github.io',
  // Pages build to `name.html` and are linked without a trailing slash, the same URLs the
  // old site had (/capybara-defense/privacy, /docs/easy/binary_search).
  trailingSlash: 'never',
  build: { format: 'file' },
  markdown: {
    processor: satteri({
      features: { directive: true },
      mdastPlugins: [callouts],
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});

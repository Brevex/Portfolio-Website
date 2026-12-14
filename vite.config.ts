import { defineConfig } from 'vite';

import { htmlTemplates } from './build/html-templates.ts';
import { pages } from './src/content/index.ts';

export default defineConfig({
  base: './',
  build: { modulePreload: { polyfill: false } },
  plugins: [
    htmlTemplates({
      partials: ['src/sections', 'src/components', 'src/assets/icons'],
      pages,
    }),
  ],
});

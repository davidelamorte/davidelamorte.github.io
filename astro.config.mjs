import { defineConfig } from 'astro/config';

// `site` is the public address: it drives the canonical URL and the absolute social image.
export default defineConfig({
  site: 'https://davidelamorte.github.io',
  compressHTML: true,
  build: { inlineStylesheets: 'always' },
  image: { responsiveStyles: false },
});

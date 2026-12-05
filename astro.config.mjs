import { defineConfig, fontProviders } from 'astro/config';
export default defineConfig({
  site: 'https://hesla.manena.info',
  fonts: [{
    provider: fontProviders.fontsource(),
    name: 'Inter',
    cssVariable: '--font-inter',
    weights: [400, 500, 600, 700],
    styles: ['normal', 'italic'],
    subsets: ['latin', 'latin-ext'],
    formats: ['woff2'],
  }],
});

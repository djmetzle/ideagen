// @ts-check
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';

// https://astro.build/config
export default defineConfig({
  // The site's own URL: og:url and the canonical are absolute (without it, og:url was http://localhost:4321/).
  site: 'https://ideagen.djmetzle.io',
  integrations: [vue()],
  // Keep license comments (/*! ... */) in the minified output. Vite 7 (with Astro 6) drops them by default, which
  // removed Pico CSS's MIT notice from the built stylesheet; Vite 6 kept it.
  vite: { esbuild: { legalComments: 'inline' } }
});
// @ts-check
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';

// https://astro.build/config
export default defineConfig({
  // The site's own URL: og:url and the canonical are absolute (without it, og:url was http://localhost:4321/).
  site: 'https://ideagen.djmetzle.com',
  integrations: [vue()],
  vite: {
    // Pico CSS's MIT notice (/*! ... */) stays in the built stylesheet: esbuild minifies the CSS, keeping legal
    // comments, as under Vite 6 and 7. Vite 8's default CSS minifier (Lightning CSS) drops the notice.
    esbuild: { legalComments: 'inline' },
    build: {
      cssMinify: 'esbuild',
      // Vue's @license MIT headers stay in the built JS: Vite 8 minifies JS with Rolldown, which keeps legal
      // comments only when told to.
      rolldownOptions: { output: { comments: { legal: true } } },
    },
    css: {
      preprocessorOptions: {
        scss: {
          // src/styles/pico.scss has `@use '@picocss/pico'`. Vite 7 resolved that through the package's `main`
          // field to css/pico.min.css; Vite 8's Sass resolver no longer reads `main`, so it's named here.
          importers: [
            {
              findFileUrl: (url) =>
                url === '@picocss/pico'
                  ? new URL('./node_modules/@picocss/pico/css/pico.min.css', import.meta.url)
                  : null,
            },
          ],
        },
      },
    },
  },
});
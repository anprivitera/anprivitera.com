// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import { contentDir } from './src/consts.ts';

// https://astro.build/config
export default defineConfig({
  vite: {
    resolve: {
      alias: {
        '@content': fileURLToPath(new URL(contentDir, import.meta.url)),
      },
    },
  },
})

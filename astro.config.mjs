import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://vanilvibecoder.github.io',
  output: 'static',
  integrations: [sitemap({ customPages: ['https://vanilvibecoder.github.io/zolotaya-ruka/'] })],
  vite: {
    plugins: [tailwindcss()],
  },
});

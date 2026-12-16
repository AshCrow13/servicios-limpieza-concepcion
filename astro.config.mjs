// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: process.env.CF_PAGES_URL || process.env.SITE_URL || "https://servicios-limpieza-concepcion.ashcrow13.workers.dev",
  vite: {
    plugins: [tailwindcss()]
  }
});
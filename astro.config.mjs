// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

const nodeEnv = /** @type {Record<string, string | undefined> | undefined} */ (
  Reflect.get(globalThis, 'process')?.env
);

// https://astro.build/config
export default defineConfig({
  site: nodeEnv?.CF_PAGES_URL || nodeEnv?.SITE_URL || "https://servicios-limpieza-concepcion.ashcrow13.workers.dev",
  vite: {
    plugins: [tailwindcss()]
  }
});
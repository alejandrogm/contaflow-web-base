import { defineConfig } from 'astro/config';

// El dominio se define con SITE_URL (canonical, sitemap y robots).
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.contaflow.co',
  trailingSlash: 'never',
  // Conserva los espacios entre elementos como antes de Astro 7.
  compressHTML: true,
  // Mantiene el CSS compatible con los mismos navegadores que antes.
  vite: { build: { cssTarget: ['chrome107', 'edge107', 'firefox104', 'safari16'] } },
  build: { format: 'directory' },
});

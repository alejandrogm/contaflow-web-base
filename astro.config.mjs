import { defineConfig } from 'astro/config';

// El dominio se define con SITE_URL (canonical, sitemap y robots).
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.contaflow.co',
  trailingSlash: 'never',
  build: { format: 'directory' },
});

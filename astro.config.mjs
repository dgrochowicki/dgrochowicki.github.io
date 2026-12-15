// @ts-check
import { defineConfig } from 'astro/config';
import noOrphans from './integrations/no-orphans.mjs';

// BASE_PATH i SITE_URL ustawia workflow GitHub Actions (.github/workflows/deploy.yml).
// Lokalnie strona działa pod "/".
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  // inlineStylesheets: 'never': cały CSS w plikach, nic nie trafia do <style> w HTML
  build: { format: 'directory', inlineStylesheets: 'never' },
  integrations: [noOrphans()],
});

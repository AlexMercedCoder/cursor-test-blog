// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/** Normalize Astro `base` (root `/` or subpath like `/repo/`). */
function normalizeBase(value) {
  if (!value || value === '/') return '/';
  const withSlash = value.startsWith('/') ? value : `/${value}`;
  return withSlash.endsWith('/') ? withSlash : `${withSlash}/`;
}

/**
 * Deployment base path.
 * - Netlify / Vercel / custom domain: leave unset (defaults to `/`)
 * - GitHub Pages project site: set `ASTRO_BASE=/cursor-test-blog/` at build time
 */
const base = normalizeBase(process.env.ASTRO_BASE);

/**
 * Public site URL (canonical URLs, sitemap, Open Graph).
 * Set `ASTRO_SITE` in your host's build environment to your production URL.
 */
const site = process.env.ASTRO_SITE ?? 'https://alexmercedcoder.github.io';

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});

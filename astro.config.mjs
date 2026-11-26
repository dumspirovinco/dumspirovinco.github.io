// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// ── Hosting ────────────────────────────────────────────────────────────────
// Repo named `dumspirovinco.github.io`  → site lives at the root, keep BASE = '/'.
// Repo named anything else, e.g. `portfolio` → set BASE = '/portfolio'.
// The GitHub Action passes these in automatically; the fallbacks are for local dev.
const SITE = process.env.SITE_URL ?? 'https://dumspirovinco.github.io';
const BASE = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
  image: { layout: 'constrained' },
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-dimmed' } } },
});

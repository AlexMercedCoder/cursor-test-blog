# Navigate Blog — Astro Markdown Template

A production-ready **Astro** blog template with **markdown content collections**, styled after the [Navigate design system](https://styles.refero.design/style/045e9f2b-91d3-44cc-bc99-1ce5f3fd4ed6) (Refero / nvg8.io). Dark canvas, lime CTAs, rounded accent cards, and full **SEO** tooling.

## Features

- **Markdown posts** via Astro Content Collections (`src/content/blog/`)
- **Navigate-inspired UI** — CSS design tokens, Inter + Bebas Neue typography, no shadows
- **SEO**
  - `@astrojs/sitemap` → `/sitemap-index.xml`
  - `public/robots.txt` with sitemap reference
  - Dynamic `/llms.txt` for LLM crawlers
  - Canonical URLs, Open Graph, Twitter Cards, JSON-LD on every page

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

## Configuration

1. Set your production URL at **build time** with the `ASTRO_SITE` environment variable (canonical URLs, sitemap, Open Graph). Example for Netlify: add `ASTRO_SITE=https://your-site.netlify.app` under Site settings → Environment variables.
2. Update `src/config/site.ts` (site name, description, Twitter handle).
3. Update `Sitemap:` in `public/robots.txt` to match your live URL.

### Base path (important for CSS and assets)

Asset URLs (CSS, JS, images) depend on Astro’s `base` setting:

| Host | `ASTRO_BASE` | Notes |
|------|--------------|--------|
| Netlify, Vercel, Cloudflare (site at domain root) | *(unset — defaults to `/`)* | Works out of the box |
| GitHub Pages **project** site (`user.github.io/repo/`) | `/your-repo/` | Set in CI (this repo’s workflow uses `/cursor-test-blog/`) |

If `ASTRO_BASE` does not match where the site is actually served, styles and scripts will 404 and the page will look unstyled.

## Writing posts

Add a file under `src/content/blog/`:

```md
---
title: My Article
description: Short summary for SEO and social cards.
pubDate: 2026-05-28
tags: [astro, blog]
accent: amethyst
---

Your content here.
```

| Field | Required | Description |
|-------|----------|-------------|
| `title` | yes | Post title |
| `description` | yes | Meta description |
| `pubDate` | yes | Publish date |
| `tags` | no | Topic tags |
| `accent` | no | Card color: `amethyst`, `emerald`, `lavender`, `skybound`, `sunset`, `golden` |
| `draft` | no | Set `true` to exclude from build |

## Deploy

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder to Netlify, Vercel, GitHub Pages, Cloudflare Pages, etc.

### GitHub Pages

For a project site at `https://<user>.github.io/<repo>/`, build with:

```bash
ASTRO_BASE=/<repo>/ ASTRO_SITE=https://<user>.github.io npm run build
```

The included GitHub Actions workflow sets these for `cursor-test-blog`.

### Netlify

Connect the repo and deploy — no `ASTRO_BASE` needed. Set `ASTRO_SITE` to your Netlify URL (or custom domain) so SEO metadata is correct.

## Project structure

```
src/
  components/     # Header, Footer, BaseHead (SEO), PostCard
  config/         # site.ts — blog metadata
  content/blog/   # Markdown posts
  layouts/        # BaseLayout, BlogPostLayout
  pages/          # Routes + llms.txt.ts
  styles/         # global.css — Navigate tokens
public/
  robots.txt
  favicon.svg
  og-default.svg
```

## Design credit

Visual language based on **Navigate** from [Refero Styles](https://styles.refero.design/style/045e9f2b-91d3-44cc-bc99-1ce5f3fd4ed6). Fonts: Inter (body), Bebas Neue (display) as substitutes for Aeonik and Oldschool Grotesk.

## License

MIT — use freely for personal and commercial projects.

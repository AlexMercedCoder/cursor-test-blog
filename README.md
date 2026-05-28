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

1. Set your deployment URL in `astro.config.mjs`:

```js
export default defineConfig({
  site: 'https://your-domain.com',
  // ...
});
```

2. Update `src/config/site.ts` (site name, description, Twitter handle).
3. Update `Sitemap:` in `public/robots.txt` to match your `site` URL.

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

If using a project subpath, set `site` to `https://<user>.github.io/<repo>/` and add `base: '/<repo>/'` in `astro.config.mjs`.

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

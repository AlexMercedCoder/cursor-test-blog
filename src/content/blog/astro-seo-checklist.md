---
title: Astro SEO checklist for static blogs
description: Sitemap, robots.txt, llms.txt, canonical URLs, and structured data — everything this template ships with.
pubDate: 2026-05-24
updatedDate: 2026-05-26
author: Navigate Editorial
tags: [seo, astro, llms]
accent: emerald
---

Search engines and AI crawlers both benefit from clear, machine-readable signals. This template includes the essentials out of the box.

## Sitemap

The `@astrojs/sitemap` integration generates `sitemap-index.xml` at build time. Every published route — home, blog index, posts, and about — is included automatically.

Set the `site` field in `astro.config.mjs` so URLs are absolute and correct.

## robots.txt

`public/robots.txt` allows all crawlers and points to your sitemap. Common AI user-agents are explicitly allowed; adjust if your policy differs.

## llms.txt

The `/llms.txt` endpoint is generated dynamically. It summarizes the site, links to key pages, and lists every published post with descriptions — useful for LLM discovery per the [llms.txt proposal](https://llmstxt.org/).

## Meta tags and canonical URLs

`BaseHead.astro` outputs:

- `<title>` and meta description
- Canonical `<link rel="canonical">`
- Open Graph and Twitter Card tags
- JSON-LD (`WebSite` or `BlogPosting`)

Each blog post passes article-specific metadata: publish date, modified date, author, and tags.

## Per-post SEO

In frontmatter, write a compelling `description` (150–160 characters works well for snippets). Optional `image` paths become `og:image` for social previews.

```yaml
description: One clear sentence that summarizes the article.
image: /images/my-cover.jpg
```

Deploy, submit your sitemap to Google Search Console, and you're set.

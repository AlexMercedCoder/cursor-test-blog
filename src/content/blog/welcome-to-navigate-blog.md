---
title: Welcome to Navigate Blog
description: Get started with this Astro markdown blog template — design tokens, content collections, and SEO baked in.
pubDate: 2026-05-20
author: Navigate Editorial
tags: [astro, template, getting-started]
accent: amethyst
---

Welcome! This is your first post. The **Navigate** design system brings a modern dark canvas, lime-squeeze CTAs, and rounded accent cards — perfect for a blog that feels bold without sacrificing readability.

## Writing posts

Create a new `.md` file in `src/content/blog/` with frontmatter:

```yaml
---
title: My Post Title
description: A short summary for SEO and cards.
pubDate: 2026-05-28
tags: [topic, another]
accent: emerald
---
```

Your markdown body goes here. Astro generates a static page at `/blog/my-post-title/`.

## Markdown features

You get the usual markdown goodies:

- **Bold** and _italic_ text
- Lists and blockquotes
- Code blocks with syntax highlighting
- Links that pick up the lime accent on dark sections

> Good design is obvious. Great design is transparent. — Joe Sparano

## Next steps

1. Update `site` in `astro.config.mjs` to your production URL.
2. Edit `src/config/site.ts` with your blog name and social handles.
3. Replace these sample posts with your own writing.

Happy publishing!

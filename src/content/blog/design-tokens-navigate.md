---
title: Navigate design tokens in CSS
description: How this blog maps the Refero Navigate style — midnight canvas, ghost white panels, and playful accent cards.
pubDate: 2026-05-18
tags: [design, css, refero]
accent: sunset
---

The visual system is based on [Navigate on Refero Styles](https://styles.refero.design/style/045e9f2b-91d3-44cc-bc99-1ce5f3fd4ed6) — a "neon playroom" aesthetic with a dominant dark background and vivid accent blocks.

## Core colors

| Token | Hex | Use |
|-------|-----|-----|
| Midnight Abyss | `#141414` | Page background |
| Ghost White | `#fdf9f0` | Contrasting panels |
| Lime Squeeze | `#c7ff69` | Primary CTAs & links |

Accent colors (amethyst, emerald, skybound, etc.) appear on **cards only**, not body text — matching the design guidelines.

## Typography

Display headings use **Bebas Neue** as a stand-in for Oldschool Grotesk. Body copy uses **Inter** in place of Aeonik. Both are loaded from Google Fonts in `global.css`.

## Shape language

- Cards: `43.2px` border radius
- Buttons: pill-shaped at `25.146px`
- No drop shadows — hierarchy comes from color blocks

Extend `src/styles/global.css` to add components while keeping tokens in `:root` for consistency across pages.

/** Site-wide configuration — update `site` in astro.config.mjs to match your deployment URL. */
export const SITE = {
  name: 'Navigate Blog',
  title: 'Navigate Blog — Ideas in motion',
  description:
    'A modern markdown blog built with Astro. Bold design, sharp writing, and full SEO out of the box.',
  author: 'Navigate Editorial',
  language: 'en',
  locale: 'en_US',
  twitter: '@navigateblog',
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/blog/', label: 'Blog' },
  { href: '/about/', label: 'About' },
] as const;

/** Accent colors for decorative post cards (Navigate palette). */
export const ACCENT_COLORS = [
  'amethyst',
  'emerald',
  'lavender',
  'skybound',
  'sunset',
  'golden',
] as const;

export type AccentColor = (typeof ACCENT_COLORS)[number];

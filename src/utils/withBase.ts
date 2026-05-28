/** Prefix a path with the Astro `base` (e.g. GitHub Pages subpath). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\//, '')}`;
}

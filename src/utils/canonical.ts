/** Build an absolute canonical URL that respects Astro `site` and `base`. */
export function getCanonicalUrl(pathname: string, site: URL | string | undefined): string {
  const siteHref = (typeof site === 'string' ? site : site?.href) ?? 'https://example.com/';
  const base = import.meta.env.BASE_URL;
  const normalizedPath = pathname.startsWith(base)
    ? pathname
    : `${base}${pathname.replace(/^\//, '')}`;
  return new URL(normalizedPath, siteHref.endsWith('/') ? siteHref : `${siteHref}/`).href;
}

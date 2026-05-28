import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';

export const GET: APIRoute = async () => {
  const base = import.meta.env.BASE_URL;
  const siteUrl = new URL(base, import.meta.env.SITE).href;
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    '## Site',
    `- URL: ${siteUrl}`,
    `- Language: ${SITE.language}`,
    `- Sitemap: ${new URL('sitemap-index.xml', siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`).href}`,
    `- Robots: ${new URL('robots.txt', siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`).href}`,
    '',
    '## About',
    `This is a static markdown blog built with Astro. Content is written in Markdown under src/content/blog/.`,
    `Design follows the Navigate style reference (modern dark, lime accents, rounded cards).`,
    '',
    '## Optional',
    `- [About](${new URL('about/', siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`).href}): About this blog and template`,
    `- [Blog index](${new URL('blog/', siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`).href}): All published articles`,
    '',
    '## Posts',
    ...posts.flatMap((post) => [
      `- [${post.data.title}](${new URL(`blog/${post.id}/`, siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`).href}): ${post.data.description}`,
    ]),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

import type { APIRoute } from 'astro';
import { formatISODate, getEssays, getSlug, getTags } from '../lib/posts';
import { withBase } from '../lib/site';

type SitemapEntry = {
  path: string;
  lastmod?: string;
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL('https://vectordai2000.github.io');
  const essays = await getEssays();
  const tags = getTags(essays);
  const latestDate = essays[0]?.data.date;
  const latestISO = latestDate ? formatISODate(latestDate) : undefined;

  const entries: SitemapEntry[] = [
    { path: '/', lastmod: latestISO },
    { path: '/archive/', lastmod: latestISO },
    { path: '/about/' },
    { path: '/contact/' },
    { path: '/listening/' },
    ...essays.map((essay) => ({
      path: `/essays/${getSlug(essay)}/`,
      lastmod: formatISODate(essay.data.updated ?? essay.data.date),
    })),
    ...tags.map((tag) => {
      const dates = essays
        .filter((essay) => essay.data.tags.includes(tag.name))
        .map((essay) => (essay.data.updated ?? essay.data.date).getTime());
      return {
        path: `/tags/${encodeURIComponent(tag.name)}/`,
        lastmod: dates.length ? formatISODate(new Date(Math.max(...dates))) : undefined,
      };
    }),
  ];

  const urls = entries
    .map((entry) => {
      const loc = escapeXml(new URL(withBase(entry.path), origin).href);
      const lastmod = entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : '';
      return `  <url>\n    <loc>${loc}</loc>${lastmod}\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

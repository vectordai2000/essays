import type { APIRoute } from 'astro';
import { withBase } from '../lib/site';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://vectordai2000.github.io');
  const sitemap = new URL(withBase('/sitemap.xml'), origin).href;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

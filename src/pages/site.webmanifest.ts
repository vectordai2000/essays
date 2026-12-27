import type { APIRoute } from 'astro';
import { siteConfig } from '../config';
import { withBase } from '../lib/site';

export const GET: APIRoute = () => {
  const manifest = {
    name: `${siteConfig.title} · ${siteConfig.subtitle}`,
    short_name: siteConfig.title,
    description: siteConfig.description,
    lang: siteConfig.language,
    start_url: withBase('/'),
    scope: withBase('/'),
    display: 'standalone',
    background_color: '#f3eee4',
    theme_color: '#f3eee4',
    icons: [
      {
        src: withBase('/favicon.svg'),
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: withBase('/apple-touch-icon.png'),
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};

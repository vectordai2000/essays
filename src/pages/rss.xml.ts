import rss from '@astrojs/rss';
import { marked } from 'marked';
import type { APIRoute } from 'astro';
import { siteConfig } from '../config';
import { getEssays, getSlug } from '../lib/posts';
import { withBase } from '../lib/site';

/** 把 Markdown 渲染结果里的站内根路径链接补上部署子路径。 */
function localizeFeedHtml(html: string): string {
  const basePath = withBase('/');
  if (basePath === '/') return html;
  const prefix = basePath.replace(/\/$/, '');
  return html.replace(/(\b(?:href|src)=["'])\/(?!\/)/g, `$1${prefix}/`);
}

export const GET: APIRoute = async (context) => {
  const origin = context.site ?? new URL('https://vectordai2000.github.io');
  const essays = await getEssays();

  const items = await Promise.all(
    essays.map(async (essay) => {
      const html = await marked.parse(essay.body ?? '', { async: true, gfm: true });
      return {
        title: essay.data.title,
        description: essay.data.description,
        pubDate: essay.data.date,
        link: new URL(withBase(`/essays/${getSlug(essay)}/`), origin).href,
        content: localizeFeedHtml(html),
        categories: essay.data.tags,
        author: siteConfig.author,
      };
    }),
  );

  return rss({
    title: `${siteConfig.title} · ${siteConfig.subtitle}`,
    description: siteConfig.description,
    site: new URL(withBase('/'), origin),
    items,
    customData: `<language>zh-cn</language>`,
  });
};

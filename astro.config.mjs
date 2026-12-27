import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';

/**
 * 部署路径会自动适配 GitHub Pages：
 * - 仓库名为 <用户名>.github.io 时，站点位于根路径；
 * - 普通仓库会自动部署到 /<仓库名>/ 子路径；
 * - 也可以手动设置环境变量 SITE_URL 与 BASE_PATH（例如绑定自定义域名后）。
 */
const repository = process.env.GITHUB_REPOSITORY ?? '';
const [owner = '', repoName = ''] = repository.split('/');
const isUserSite = Boolean(owner && repoName.toLowerCase() === `${owner.toLowerCase()}.github.io`);

const site = (process.env.SITE_URL || (owner ? `https://${owner}.github.io` : 'https://vectordai2000.github.io')).replace(/\/+$/, '');
const rawBase = process.env.BASE_PATH || (repository ? (isUserSite ? '/' : `/${repoName}`) : '/');
const base = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;

/**
 * Markdown 里手写的根路径链接（例如 /archive/）需要带上部署子路径，
 * 否则项目站点部署到 GitHub Pages 后会跳到域名根目录。
 */
function rehypeBaseLinks() {
  const prefix = base === '/' ? '' : base.replace(/\/$/, '');
  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'element' && node.properties) {
      if (node.tagName === 'a' && typeof node.properties.href === 'string') {
        const { href } = node.properties;
        if (href.startsWith('/') && !href.startsWith('//')) {
          node.properties.href = `${prefix}${href}`;
        }
      }
      if (node.tagName === 'img' && typeof node.properties.src === 'string') {
        const { src } = node.properties;
        if (src.startsWith('/') && !src.startsWith('//')) {
          node.properties.src = `${prefix}${src}`;
        }
      }
    }
    if (Array.isArray(node.children)) node.children.forEach(walk);
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  markdown: {
    processor: unified({
      rehypePlugins: [[rehypeBaseLinks, {}]],
    }),
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});

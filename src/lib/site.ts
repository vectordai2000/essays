const rawBase = import.meta.env.BASE_URL || '/';

/** 始终以斜杠结尾的部署根路径，例如 "/" 或 "/essays/"。 */
export const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

/** 给站内路径加上部署子路径；外部链接、锚点和 mailto 原样返回。 */
export function withBase(path = ''): string {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(path)) return path;
  const normalized = path.replace(/^\/+/, '');
  return `${base}${normalized}`;
}

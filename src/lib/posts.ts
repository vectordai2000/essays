import { getCollection, type CollectionEntry } from 'astro:content';

export type Essay = CollectionEntry<'essays'>;
export type PageEntry = CollectionEntry<'pages'>;

const TIME_ZONE = 'Asia/Shanghai';

/** 文件名就是文章地址；去掉可能的 .md 后缀。 */
export function getSlug(entry: Essay | PageEntry): string {
  return entry.id.replace(/\.md$/i, '');
}

/** 已发布文章，按日期从新到旧排序。开发模式会额外显示草稿，方便预览。 */
export async function getEssays(): Promise<Essay[]> {
  const entries = await getCollection('essays', ({ data }) => import.meta.env.DEV || !data.draft);
  return entries.sort((a, b) => {
    const diff = b.data.date.getTime() - a.data.date.getTime();
    return diff !== 0 ? diff : a.data.title.localeCompare(b.data.title, 'zh-CN');
  });
}

function getDateParts(date: Date) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const value = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? '';
  return { year: value('year'), month: value('month'), day: value('day') };
}

/** 2026.12.20 */
export function formatDate(date: Date): string {
  const { year, month, day } = getDateParts(date);
  return `${year}.${month}.${day}`;
}

/** 2026-12-20，用于 <time datetime>。 */
export function formatISODate(date: Date): string {
  const { year, month, day } = getDateParts(date);
  return `${year}-${month}-${day}`;
}

/** 2026 年 12 月 20 日 */
export function formatLongDate(date: Date): string {
  const { year, month, day } = getDateParts(date);
  return `${year} 年 ${Number(month)} 月 ${Number(day)} 日`;
}

export function getYear(date: Date): string {
  return getDateParts(date).year;
}

/** 只保留月日：12.20 */
export function formatMonthDay(date: Date): string {
  const { month, day } = getDateParts(date);
  return `${month}.${day}`;
}

export type ReadingStats = {
  minutes: number;
  words: number;
};

/** 粗略估算中文字数与阅读时间，用于文章列表和正文页。 */
export function getReadingStats(entry: Essay): ReadingStats {
  const plain = (entry.body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_~\-|]/g, ' ');
  const cjkPattern = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g;
  const cjk = plain.match(cjkPattern)?.length ?? 0;
  const latin = plain.replace(cjkPattern, ' ').match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g)?.length ?? 0;
  const words = cjk + latin;
  const minutes = Math.max(1, Math.ceil((cjk + latin * 2) / 320));
  return { minutes, words };
}

export type TagInfo = {
  name: string;
  count: number;
};

export function getTags(essays: Essay[]): TagInfo[] {
  const counts = new Map<string, number>();
  for (const essay of essays) {
    for (const tag of essay.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

export type YearGroup = {
  year: string;
  essays: Essay[];
};

export function getYearGroups(essays: Essay[]): YearGroup[] {
  const groups = new Map<string, Essay[]>();
  for (const essay of essays) {
    const year = getYear(essay.data.date);
    const list = groups.get(year) ?? [];
    list.push(essay);
    groups.set(year, list);
  }
  return [...groups.entries()]
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .map(([year, list]) => ({ year, essays: list }));
}

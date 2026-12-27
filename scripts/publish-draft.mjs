/**
 * 把 drafts/ 里的一篇草稿正式放入 content/essays/：
 *   npm run publish-draft -- drafts/on-walking.md
 *
 * 只做本地“入库”：校验并整理 Frontmatter、把草稿移到正式文章目录。
 * 不会自动提交或推送；确认预览无误后再推送。
 */
import { existsSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const draftsDir = join(root, 'drafts');
const essaysDir = join(root, 'content', 'essays');
const args = process.argv.slice(2);
const draftArg = args.find((arg) => !arg.startsWith('--'));

if (!draftArg) {
  console.error('用法：npm run publish-draft -- drafts/文章文件名.md');
  process.exit(1);
}

const relativeToCwd = resolve(process.cwd(), draftArg);
const inDrafts = resolve(draftsDir, draftArg);
const draftPath = existsSync(relativeToCwd) ? relativeToCwd : inDrafts;
if (!existsSync(draftPath)) {
  console.error(`找不到草稿：${draftArg}`);
  process.exit(1);
}

const insideDrafts = relative(draftsDir, draftPath);
if (insideDrafts.startsWith('..') || isAbsolute(insideDrafts)) {
  console.error('只能发布 drafts/ 目录里的草稿。');
  process.exit(1);
}

const dateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});
const part = (parts, type) => parts.find((item) => item.type === type)?.value ?? '';
const todayParts = dateFormatter.formatToParts(new Date());
const today = `${part(todayParts, 'year')}-${part(todayParts, 'month')}-${part(todayParts, 'day')}`;

const normalizeDate = (value) => {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const p = dateFormatter.formatToParts(value);
    return `${part(p, 'year')}-${part(p, 'month')}-${part(p, 'day')}`;
  }
  const text = String(value ?? '').trim();
  const match = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const [, year, month, day] = match;
  const check = new Date(`${year}-${month}-${day}T00:00:00Z`);
  if (Number.isNaN(check.getTime()) || check.toISOString().slice(0, 10) !== text) return null;
  return text;
};

const normalizeSlug = (value) =>
  String(value ?? '')
    .trim()
    .toLowerCase();

const raw = readFileSync(draftPath, 'utf8');
const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
if (!match) {
  console.error('草稿缺少 Frontmatter，无法发布。请参考 drafts/_模板.md 或让我来帮你整理。');
  process.exit(1);
}

let meta;
try {
  meta = parse(match[1]) ?? {};
} catch (error) {
  console.error(`草稿的 Frontmatter 格式有误：${error.message}`);
  process.exit(1);
}

const body = match[2].trim();
const title = String(meta.title ?? '').trim();
const description = String(meta.description ?? '').trim();
const slug = normalizeSlug(meta.slug || basename(draftPath, '.md'));
const date = normalizeDate(meta.date ?? today);
const updated = meta.updated !== undefined ? normalizeDate(meta.updated) : null;
const tags = Array.isArray(meta.tags) ? meta.tags.map((tag) => String(tag).trim()).filter(Boolean) : [];
const quote = meta.quote !== undefined ? String(meta.quote).trim() : '';
const featured = meta.featured === true;

const problems = [];
if (!title) problems.push('缺少 title');
if (!description || description.includes('发布前补全')) problems.push('description 还没有补全');
if (description.length > 220) problems.push('description 超过 220 字');
if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) problems.push('slug 只能使用小写英文字母、数字和连字符');
if (!date) problems.push('date 应为 YYYY-MM-DD');
if (meta.updated !== undefined && !updated) problems.push('updated 应为 YYYY-MM-DD');
if (!body) problems.push('正文为空');
if (tags.some((tag) => /[\/?#]/.test(tag))) problems.push('tags 不能包含 /、? 或 #');

if (problems.length > 0) {
  console.error('这篇草稿还不能发布：');
  problems.forEach((problem) => console.error(`  - ${problem}`));
  console.error('把内容补全后再运行一次，或者直接告诉我，我来帮你整理。');
  process.exit(1);
}

const outputPath = join(essaysDir, `${slug}.md`);
if (existsSync(outputPath)) {
  console.error(`正式文章已存在：content/essays/${slug}.md`);
  console.error('请先在草稿里换一个 slug，避免覆盖已经发布的文章。');
  process.exit(1);
}

const lines = ['---', `title: ${JSON.stringify(title)}`, `description: ${JSON.stringify(description)}`, `date: ${date}`];
if (updated) lines.push(`updated: ${updated}`);
lines.push(`tags: ${JSON.stringify(tags)}`);
if (quote) lines.push(`quote: ${JSON.stringify(quote)}`);
if (featured) lines.push('featured: true');
lines.push('draft: false', '---', '');

writeFileSync(outputPath, `${lines.join('\n')}\n${body}\n`, 'utf8');
unlinkSync(draftPath);

console.log(`已把草稿发布到正式文章目录：content/essays/${slug}.md`);
console.log('草稿文件已从 drafts/ 移出。下一步：');
console.log('  1. 运行 npm run check 与 npm run build 检查；');
console.log('  2. 运行 npm run dev 预览文章（可选）；');
console.log('  3. 提交并推送到 GitHub，或直接告诉我来推送。');

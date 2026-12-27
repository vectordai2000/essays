/**
 * 在 drafts/ 下新建一篇草稿（不会进入网站，也不会被 Git 推送）：
 *   npm run draft -- "文章标题" "english-slug"
 *   npm run new -- "文章标题" "english-slug"
 * slug 可以省略，默认为 draft-日期；同名时会自动追加序号。
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [titleArg, slugArg] = process.argv.slice(2);
const title = titleArg?.trim();

if (!title) {
  console.error('用法：npm run draft -- "文章标题" "english-slug"');
  console.error('示例：npm run draft -- "关于散步这件事" "on-walking"');
  console.error('说明：slug 可省略；草稿只保存在本地 drafts/，发布时再告诉我。');
  process.exit(1);
}

const parts = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).formatToParts(new Date());
const part = (type) => parts.find((item) => item.type === type)?.value ?? '';
const date = `${part('year')}-${part('month')}-${part('day')}`;

const sanitize = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const explicitSlug = Boolean(slugArg?.trim());
const baseSlug = sanitize(slugArg?.trim() || `draft-${date}`);
if (!baseSlug) {
  console.error('slug 只能使用英文字母、数字和连字符，例如 on-walking。');
  process.exit(1);
}

const draftsDir = join(root, 'drafts');
const essaysDir = join(root, 'content', 'essays');
let slug = baseSlug;
let counter = 2;

while (existsSync(join(draftsDir, `${slug}.md`)) || existsSync(join(essaysDir, `${slug}.md`))) {
  if (explicitSlug) {
    console.error(`已存在同名草稿或文章：${slug}.md`);
    console.error('请换一个 slug，或直接打开原文件继续写。');
    process.exit(1);
  }
  slug = `${baseSlug}-${counter}`;
  counter += 1;
}

const filePath = join(draftsDir, `${slug}.md`);
const template = `---
title: ${JSON.stringify(title)}
slug: "${slug}"
description: "一句话摘要（发布前补全）"
date: ${date}
tags: ["随笔"]
status: draft
# quote: "如果有一个句子想放在首页摘句里，可以写在这里。"
# featured: false
---

从这里开始写。

## 小标题

段落……
`;

mkdirSync(draftsDir, { recursive: true });
writeFileSync(filePath, template, 'utf8');

console.log(`已创建草稿：drafts/${slug}.md`);
console.log('这份草稿只保存在本地，不会进入网站，也不会被推送到 GitHub。');
console.log('写完后可以告诉我：「发布 drafts/' + slug + '.md」，我会整理并推送到博客。');
console.log('也可以自己运行：npm run publish-draft -- drafts/' + slug + '.md');

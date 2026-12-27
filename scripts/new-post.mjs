/**
 * 新建一篇草稿：
 *   npm run new -- "文章标题" "english-slug"
 * slug 可以省略，默认为 essay-日期；文件名会成为文章地址的一部分。
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [titleArg, slugArg] = process.argv.slice(2);
const title = titleArg?.trim();

if (!title) {
  console.error('用法：npm run new -- "文章标题" "english-slug"');
  console.error('示例：npm run new -- "关于散步这件事" "on-walking"');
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

const rawSlug = slugArg?.trim() || `essay-${date}`;
const slug = rawSlug
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

if (!slug) {
  console.error('slug 只能使用英文字母、数字和连字符，例如 on-walking。');
  process.exit(1);
}

const folder = join(root, 'content', 'essays');
const filePath = join(folder, `${slug}.md`);

if (existsSync(filePath)) {
  console.error(`已存在同名文章：content/essays/${slug}.md`);
  console.error('请换一个 slug，或直接打开原文件继续写。');
  process.exit(1);
}

const template = `---
title: ${JSON.stringify(title)}
description: "在这里写一句话摘要，它会出现在文章列表和分享卡片里。"
date: ${date}
tags: ["随笔"]
# quote: "如果有一个句子想放在首页摘句里，可以写在这里。"
# featured: true
draft: true
---

从这里开始写。

## 小标题

段落……
`;

mkdirSync(folder, { recursive: true });
writeFileSync(filePath, template, 'utf8');

console.log(`已创建草稿：content/essays/${slug}.md`);
console.log('接下来：');
console.log('  1. 写正文，补全 description 与 tags；');
console.log('  2. 运行 npm run dev，在本地预览草稿效果；');
console.log('  3. 把 draft: true 改为 draft: false；');
console.log('  4. 提交并推送到 GitHub，Actions 会自动发布。');

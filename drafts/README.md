# 草稿区

这里用来放还没准备公开的随笔草稿。它和正式文章目录 `content/essays/` 是分开的：

- `drafts/` 里的实际草稿**不会进入网站构建**；
- 也不会被提交到公开的 GitHub 仓库（`.gitignore` 只放行了本说明和 `_模板.md`）；
- 只有你确认“可以发布”之后，草稿才会被移入 `content/essays/` 并推送上线。

## 新建一篇草稿

在项目根目录运行：

```bash
npm run draft -- "散步时想到的事" "on-walking"
```

也可以继续用 `npm run new -- "标题" "english-slug"`，效果一样。slug 可以省略，默认会生成 `draft-日期`。

不想用命令时，复制 `_模板.md` 并改名也可以。草稿可以写得很随意，不必一开始就填好所有字段。

## 写完之后

告诉我：

> 发布 `drafts/on-walking.md`

我会读一遍草稿，帮你补全标题、摘要、日期和标签，整理正文格式，移入正式文章目录，检查构建，然后提交并推送到博客。

你也可以自己把它移到正式目录：

```bash
npm run publish-draft -- drafts/on-walking.md
```

这个命令只会做本地“入库”（移到 `content/essays/`、整理 Frontmatter），不会自动提交或推送。入库后请先运行 `npm run check` 和 `npm run build`，再提交并推送。

## 草稿的 Frontmatter

```yaml
---
title: "文章标题"
slug: "english-slug"
description: "一句话摘要，会显示在列表、分享卡片和 RSS 里。"
date: 2026-12-27
tags: ["随笔"]
status: draft
# quote: "可选的摘句，置顶时显示在首页。"
# featured: false
---
```

发布时 `slug` 和 `status` 会被移除；`slug` 会成为网址的一部分（`/essays/english-slug/`），请使用小写英文字母、数字和连字符。`description` 建议 80 字以内、最多 220 字。

如果草稿里想配图，可以先把图片放在 `drafts/assets/`（同样不会被上传）；发布时我会把图片移到 `public/images/` 并改好站内引用。

> 草稿只保存在这台电脑上。它不会自动同步到 GitHub；如果需要备份，可以手动复制 `drafts/` 文件夹。

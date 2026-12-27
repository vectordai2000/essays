<div align="center">
  <img src="docs/preview.png" alt="Vector · 个人随笔：纸页与朱印风格的首页" width="100%" />
</div>

<h1 align="center">Vector · 个人随笔</h1>

<p align="center"><em>把一些想法，留在时间里。</em></p>

<p align="center">
  <a href="https://vectordai2000.github.io/essays/"><strong>在线阅读 →</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/vectordai2000/essays">GitHub 仓库</a>
</p>

<p align="center">一个纸页与朱印风格的个人随笔博客。<br />不追热点，不为流量写作，只安静地记录一些关于生活、阅读与思考的片段。</p>

---

## 这是什么

这是一套可以直接使用的**个人随笔博客**，与技术文档博客区分开来：

- 文章是你自己的思考与感受，写在本地 Markdown 文件里，不依赖任何内容平台；
- 推送到 GitHub 后，由 GitHub Actions 自动构建并发布到 GitHub Pages；
- 没有数据库、服务器、评论系统、统计脚本，也不依赖第三方字体 CDN，所有页面都是预渲染的静态 HTML；
- 想交流时，可以通过「联系」页的邮件表单来信；它复用技术博客已有的 Web3Forms 投递，只有主动提交时才会把内容转送到邮箱；
- 想搬走时，带走整个文件夹即可；想换主题时，改一个 CSS 文件即可。

它和你的技术博客可以同时存在：技术博客继续放在 `vectordai2000.github.io`，这个随笔博客部署在独立仓库（推荐仓库名 `essays`），地址是 `https://vectordai2000.github.io/essays/`，两边互不打扰。

## 已经具备的细节

- **纸页与朱印的编辑手记风格**：宋体标题、朱砂色点缀、淡墨大字、手写便笺、纸纹与留白。
- **深色模式**：跟随系统偏好，也可以手动切换；会记住你的选择。
- **为长文阅读而设计**：约 740px 的阅读栏宽、舒展的行高、首字下沉、章节自动编号、自动目录、顶部阅读进度条。
- **文章之间可以自然漫步**：上一篇 / 下一篇、按年份归档、按主题浏览。
- **联系与来信**：独立的 `/contact/` 联系页，信件通过 Web3Forms 投递到邮箱；带字段校验、发送中 / 失败 / 成功状态、字数统计、蜜罐防垃圾和隐私说明。顶部导航、页脚和每篇文章结尾都有入口。
- **听觉手记与伴读音乐**：独立的 `/listening/` 歌单页，六首来自私人曲库的慢歌已经转成网页音频，可以边听边在站内切换文章，音乐不会中断。播放器在右下角，不自动播放、点击才出声；支持播放 / 暂停、上一首 / 下一首、进度、音量与歌单。首页、文章结尾和页脚都有入口。
- **RSS 全文输出**：`/rss.xml`，订阅者无需打开网站也能读到完整文章。
- **完整的站点配套**：站点地图 `sitemap.xml`、`robots.txt`、Open Graph 分享卡片、favicon、主屏幕图标、Web App Manifest、自定义 404 页。
- **草稿区与发布流程**：先在本地 `drafts/` 里写草稿，确认后再发布到 `content/essays/`；草稿不会进入网站构建，也不会被推送到公开仓库。可以让我代为整理和推送，也可以自己运行 `npm run publish-draft`。
- **部署省心**：自动识别 GitHub Pages 的仓库子路径，自动修正站内链接、资源路径、RSS 与站点地图。
- **无障碍与响应式**：通过 axe 的 WCAG 2A / 2AA 自动检查；在 320px–1440px 宽度下无横向溢出；尊重系统的“减少动态效果”设置。

## 快速开始

需要 **Node.js 22.12 或更高版本**。仓库已包含 `package-lock.json`，依赖版本固定。

```bash
npm install
npm run dev
```

打开终端提示的地址（默认是 `http://localhost:4321/`）即可预览。

```bash
npm run build     # 构建静态站点到 dist/
npm run preview   # 本地预览构建结果
npm run check     # Astro 类型检查与内容 schema 检查
```

## 开始写作

### 草稿区：先写，再发布

草稿单独放在项目根目录的 `drafts/` 里。`drafts/` 下的实际草稿**不会进入网站构建，也不会被提交到公开的 GitHub 仓库**；只有你确认发布之后，它才会进入 `content/essays/` 并出现在博客上。

```bash
npm run draft -- "散步时想到的事" "on-walking"
```

`npm run new` 效果相同。第一个参数是标题，第二个参数是以后文章地址使用的英文 slug（小写字母、数字和连字符）；slug 可以省略，默认生成 `draft-日期`。

命令会在 `drafts/` 下创建一篇草稿，格式如下：

```markdown
---
title: "散步时想到的事"
slug: "on-walking"
description: "一句话摘要（发布前补全）"
date: 2026-12-27
tags: ["生活", "思考"]
status: draft
# quote: "可选的摘句，置顶时显示在首页。"
# featured: false
---

正文第一段。文章第一段会自动做首字下沉。

## 第一个小标题

正文……
```

草稿可以写得很随意，字段不全也没关系。写完之后对我说：

> 发布 `drafts/on-walking.md`

我会读一遍草稿，帮你补全标题、摘要、日期和标签，整理正文格式，移入正式文章目录，检查构建，然后提交并推送到博客。

也可以自己运行：

```bash
npm run publish-draft -- drafts/on-walking.md
```

这个命令只做本地的“入库”：校验 Frontmatter、去掉 `slug` 与 `status`、写入 `draft: false`、把文件移到 `content/essays/`。它**不会自动提交或推送**；入库后请先运行 `npm run check` 和 `npm run build`，再提交并推送。

> `drafts/README.md` 和 `drafts/_模板.md` 会被版本管理；其余 `drafts/` 下的实际草稿只保存在本机。草稿里的图片可以先放 `drafts/assets/`，发布时再一起处理。

### 正式文章的 Frontmatter

发布后的正式文章在 `content/essays/`，开头格式如下（`publish-draft` 会自动整理）：

```markdown
---
title: "散步时想到的事"
description: "一句会显示在文章列表、分享卡片和 RSS 里的摘要。"
date: 2026-12-27
tags: ["生活", "思考"]
quote: "如果这篇被置顶，这句话会显示在首页的摘句里。"
featured: false
draft: false
---

正文第一段。文章第一段会自动做首字下沉。

## 第一个小标题

正文……
```

| 字段 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | 是 | — | 文章标题 |
| `description` | 是 | — | 摘要，220 字以内；用于列表、分享卡片、RSS 和页面描述 |
| `date` | 是 | — | 写作日期，格式 `YYYY-MM-DD`，决定排序与归档年份 |
| `tags` | 否 | `[]` | 主题标签，如 `["写作", "思考"]`；请勿包含 `/` |
| `quote` | 否 | — | 一句话摘句；文章被置顶时会显示在首页右侧 |
| `featured` | 否 | `false` | 设为 `true` 会在首页“从这里开始”中置顶；没有时为最新一篇 |
| `draft` | 否 | `false` | 兼容字段；`publish-draft` 会写入 `false`，正式文章一般无需手动设置 |
| `updated` | 否 | — | 修订日期，格式 `YYYY-MM-DD`；填写后文章页与元信息会显示 |

几个约定：

- **文件名就是网址**：`content/essays/on-walking.md` 对应 `/essays/on-walking/`。请使用英文或拼音文件名，发布后尽量不要改名；如果确实要改名，记得给旧地址保留跳转。
- 日期、排序、标签、阅读时长、目录、上下篇都是构建时自动生成的，不需要手动维护列表或索引。
- `##` 二级标题和 `###` 三级标题会自动进入文章右侧目录，并给二级标题编号。
- Markdown 里的站内根路径链接（如 `/archive/`）和图片（如 `/images/photo.jpg`）在部署到子路径时会自动补全前缀，不需要手写 `/essays/`。

### 修改“关于”页、联系页与站点信息

| 想改什么 | 去哪里改 |
| --- | --- |
| 关于页正文 | `content/pages/about.md` |
| 联系页标题、表单文案、侧栏说明 | `src/pages/contact.astro` |
| 联系表单的 Web3Forms 标识、邮件主题、发件人显示名 | `src/config.ts` 中的 `contact` |
| 听觉手记的曲目、风格标签与听歌手记 | `src/data/listening.ts` |
| 歌单页标题、说明与试听平台链接 | `src/pages/listening.astro` |
| 站名、副标题、简介、页脚、GitHub 链接、首页文案 | `src/config.ts` |
| 颜色、字体、间距、正文排版 | `src/styles/global.css` 顶部的设计变量和对应规则 |
| 首页头图便笺/手记文案 | `src/config.ts` 中的 `note` |
| 分享卡片与主屏幕图标 | `scripts/generate-images.mjs`，改完运行 `npm run images` |
| 归档、主题页样式 | `src/pages/archive.astro`、`src/pages/tags/[tag].astro` |

> `description`、`tags`、是否置顶这些“结构信息”放在 Frontmatter；正文全部是普通的 Markdown。文章列表、归档、主题页、RSS、站点地图都由这些内容自动生成。

### 联系页与来信

联系页在 `src/pages/contact.astro`。它的投递方式和技术博客的 `contact.html` 一致：表单提交到 `https://api.web3forms.com/submit`，由 Web3Forms 把内容转送到收件邮箱。

- `src/config.ts` 中 `contact.accessKey` 是 Web3Forms 的**公开表单标识，不是密码**。这里复用了技术博客同一枚 key，所以两个站点的来信会寄到同一个邮箱；收件邮箱本身不写在代码里，也不会显示在页面上。
- 如果希望**换一个收件邮箱**：因为两个站点共用同一个 key，直接修改 Web3Forms 后台的收件地址会同时影响技术博客。如果想让随笔博客单独收信，可以在 Web3Forms 新建一个表单，把新的 access key 填到 `contact.accessKey`。`contact.subject` 是邮件主题，`contact.fromName` 是邮件里显示的发件人名称。
- 读者填写的 `name`、`email`、`topic`、`message` 会随邮件一起送达；回复时直接回复邮件，就会发给读者填写的邮箱。表单不经过本项目服务器，本站也不保存来信，提交时内容由 Web3Forms 处理；页面表单下方有相应的隐私说明。
- 防垃圾：表单包含一个隐藏的 `botcheck` 蜜罐字段。若以后收到垃圾邮件，可以在 Web3Forms 后台开启验证码，并把允许的域名限制为 `vectordai2000.github.io`。
- 目前有意只提供表单、不直接公开邮箱地址，以减少被爬虫收集的风险。如果以后想额外放一个可直接点击的 `mailto:` 邮箱，可以在配置里新增一个公开邮箱字段，再在联系页或页脚展示。
- 本地 `localhost` 预览时，真实的 Web3Forms 提交可能因域名限制被拒绝；线上页面才是真实投递环境。改表单样式时，可以先用浏览器的请求拦截或 mock 接口验证成功、失败和重置状态。

### 听觉手记：私人歌单

「听觉手记」在 `src/pages/listening.astro`，曲目与手记集中在 `src/data/listening.ts`。目前从 `D:\音乐` 中选了六首偏安静、适合回望的慢歌：赵雷《静下来》《少年锦时》、宋冬野《安和桥》、陈鸿宇《理想三旬》、陈粒《奇妙能力歌》、陈奕迅《好久不见》。

- 每首歌的 `title`、`artist`、`mood`、`note`、`src` 都可以直接编辑；增删列表条目后，页面上的曲目数量会自动变化。想换歌，改 `src/data/listening.ts` 并替换 `public/music/` 中对应的音频文件即可。
- 听歌手记只是根据歌曲气质写的初稿，建议换成你自己的真实感受与记忆；这一点比“选歌是否高级”更重要。
- 六首歌已由 FLAC 转成 128 kbps MP3，共约 25 MB，放在 `public/music/`。每首歌后面的「QQ 音乐」「网易云音乐」链接仍会按「歌手 + 歌名」跳到对应平台的搜索页；如果想增加别的平台，改 `listening.astro` 顶部的 `platforms` 数组即可。
- 播放器在 `src/components/MusicPlayer.astro`，基于 `ClientRouter` 的 `transition:persist` 实现跨页持续播放；音频使用 `preload="none"`，第一次点击播放前不会加载。播放中收起面板，音乐仍会继续。
- 入口：页脚「四处看看 → 听觉手记」、每篇文章结尾的提示，以及首页“关于这片角落”下方的链接（不占顶部导航，保持克制）。

### 插入图片

把图片放到 `public/images/`，在 Markdown 中这样引用：

```markdown
![一张傍晚的云](/images/evening-cloud.jpg)
```

`alt` 文本请写清楚，方便屏幕阅读器理解图片。图片建议先压缩到合理尺寸再提交，避免仓库越来越大。

## 部署到 GitHub Pages

这个项目已经配置好自动部署工作流：`.github/workflows/deploy.yml`。每次 `main` 或 `master` 分支收到推送，都会自动执行 `npm ci`、构建并发布到 GitHub Pages。

> **当前状态**：本目录已经初始化为本地 Git 仓库，并关联到公开仓库 [`vectordai2000/essays`](https://github.com/vectordai2000/essays)；站点已经上线。日常写作只需提交并推送到 `main`。下面的“第一次发布”步骤保留给重建、迁移或换账号时参考。

### 第一次发布

**方式一：用 GitHub Desktop（最省事）**

1. 打开 GitHub Desktop，选择 **File → Add Local Repository**，选中本文件夹。
2. 点击 **Publish repository**，仓库名填 `essays`，取消勾选 **Keep this code private**，然后发布。
3. 在浏览器打开新仓库：**Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
4. 打开 **Actions** 标签页，确认 `Deploy to GitHub Pages` 运行成功。如果第一次运行在 `Configure Pages` 一步失败（因为当时还没启用 Pages），启用 Pages 后点击 **Re-run all jobs** 即可。

部署完成后地址是（当前已上线）：

```text
https://vectordai2000.github.io/essays/
```

**方式二：在 GitHub 建好空仓库后用命令行推送**

1. 在 GitHub 新建一个公开的空仓库，例如 `essays`（不要勾选自动生成 README、.gitignore 或 License）。
2. 进入该仓库的 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
3. 在本文件夹执行：

```bash
git remote add origin https://github.com/vectordai2000/essays.git
git push -u origin main
```

如果你把仓库起成了别的名字，或 GitHub 用户名不是 `vectordai2000`，把上面的地址和 `README`/配置里的相关信息换成你自己的即可。工作流会根据实际仓库名自动计算发布路径：普通仓库发布在 `/<仓库名>/`，而名为 `<用户名>.github.io` 的仓库发布在根路径 `/`。

> 以后每次更新文章，只需要提交并推送。GitHub Desktop 用户可以填好 Summary 后点 **Commit to main → Push origin**；命令行用户执行 `git add . && git commit -m "新随笔：标题" && git push`。通常一两分钟后就能看到新版本。

### 发布后检查

- 首页：`https://vectordai2000.github.io/essays/`
- RSS：`https://vectordai2000.github.io/essays/rss.xml`
- 站点地图：`https://vectordai2000.github.io/essays/sitemap.xml`
- RSS 地址也可以在“关于”页点击“复制订阅地址”获得。

### 常见问题

| 现象 | 原因与处理 |
| --- | --- |
| Actions 在 `Configure Pages` 报错，提示没有启用 Pages | 到仓库 **Settings → Pages**，把 **Source** 设为 **GitHub Actions**，然后到 Actions 里 **Re-run all jobs**。免费账户需要公开仓库才能使用 Pages。 |
| 推送后 Actions 没有运行 | 确认推送到的是 `main` 或 `master` 分支；到 **Actions** 确认工作流没有被禁用；GitHub Pages 的来源应为 **GitHub Actions**。 |
| 草稿没有出现在线上 | `drafts/` 里的草稿本来就不会上线。确认要发布时告诉我，或运行 `npm run publish-draft -- drafts/文件名.md`；如果文章已移到 `content/essays/` 仍看不到，再检查 Frontmatter 中是否还有 `draft: true`。 |
| 子路径部署后样式或链接失效 | 不要在本地手动设置错误的 `BASE_PATH`。仓库没有自定义域名时，不需要配置任何变量，工作流会自动识别。 |
| 标签链接 404 | 标签里避免使用 `/`、`?`、`#` 等会改变 URL 结构的字符。用中文标签是可以的，浏览器会自动编码。 |
| 图片不显示 | 把图片放进 `public/images/`，Markdown 中使用 `/images/文件名`；确认大小写完全一致。 |
| 本地 `npm run build` 失败 | 先运行 `npm run check` 查看具体字段或语法问题；确认 Node.js 版本至少为 22.12。 |

### 绑定自定义域名（可选）

如果你以后想用例如 `essays.example.com`：

1. 在 `public/` 下新建名为 `CNAME` 的文件，内容只有一行域名：`essays.example.com`；
2. 按 GitHub 的提示在域名服务商处添加 DNS 记录（通常为指向 `<用户名>.github.io` 的 CNAME 记录）；
3. 到仓库 **Settings → Pages** 填写 Custom domain，并建议开启 **Enforce HTTPS**；
4. 到 **Settings → Secrets and variables → Actions → Variables** 新增两个仓库变量：
   - `SITE_URL` = `https://essays.example.com`
   - `BASE_PATH` = `/`
5. 提交并推送，等待新的一次部署完成。

工作流默认按 GitHub 仓库地址计算 `SITE_URL` 与 `BASE_PATH`；只有绑定自定义域名时，才需要通过上面两个变量覆盖。

本地模拟普通仓库子路径构建（可选）：

```powershell
$env:GITHUB_REPOSITORY = "vectordai2000/essays"
npm run build
npm run preview
```

```bash
# macOS / Linux / Git Bash
GITHUB_REPOSITORY=vectordai2000/essays npm run build
npm run preview
```

## 项目结构

```text
.
├─ drafts/                     # 本地草稿区（实际草稿不进入 Git）
│  ├─ README.md               # 草稿区使用说明
│  └─ _模板.md                # 草稿模板
├─ content/
│  ├─ essays/                 # 随笔：一篇一个 Markdown 文件
│  └─ pages/about.md          # 关于页
├─ docs/preview.png           # README 预览图
├─ public/                    # favicon、OG 图、apple-touch-icon、.nojekyll
│  └─ music/                  # 六首 128 kbps MP3（约 25 MB）
├─ scripts/
│  ├─ new-draft.mjs           # npm run draft / new
│  ├─ publish-draft.mjs       # npm run publish-draft
│  └─ generate-images.mjs     # npm run images
├─ src/
│  ├─ components/             # 页眉、页脚、文章列表行、伴读音乐播放器
│  ├─ data/listening.ts       # 听觉手记：曲目与听歌手记
│  ├─ layouts/BaseLayout.astro
│  ├─ lib/                    # 部署路径、日期、排序、阅读时长、标签
│  ├─ pages/                  # 首页、文章页、归档、主题页、关于、联系页、听觉手记、404
│  │                          # 以及 rss.xml、sitemap.xml、robots.txt、manifest
│  ├─ styles/global.css       # 设计变量、公共样式、正文排版
│  ├─ config.ts               # 站点名称与文案
│  └─ content.config.ts       # Frontmatter 校验规则
├─ .github/workflows/deploy.yml
├─ astro.config.mjs           # Astro 配置、子路径适配、Markdown 链接处理
├─ package.json
└─ README.md
```

构建产物在 `dist/`，不需要提交；`.gitignore` 已经把 `node_modules/`、`dist/`、`.astro/` 排除在外。

## 一些设计上的选择

- **为什么是 Astro**：它把页面预渲染成纯 HTML/CSS，默认不向浏览器发送多余的 JavaScript 框架；Markdown 内容、组件化页面和静态部署可以兼得。
- **为什么文章放在本地 Markdown**：平台可能改规则、限流或关停，但文件不会。你的文字以最普通的文本形式保存在自己的仓库里，随时可以迁移。
- **为什么没有评论区**：不是反对交流，而是不想让每一篇文字都背着“等待回应”的期待。想交流时，可以到「联系」页写封信，所有来信都会到邮箱；RSS 和 GitHub 也一直开着。
- **为什么没有统计脚本**：不收集访问数据，页面因此更轻，也更安静。除了「联系」页在你主动提交时会把内容交给 Web3Forms 投递之外，其余页面不加载第三方脚本。
- **为什么音乐不自动播放**：阅读需要安静，也需要选择权。播放器默认收起、点击后才出声，并保留独立的进度、音量和歌单控制；音乐只在你主动开始时陪伴，而不是替读者做决定。
- **字体策略**：使用系统自带的宋体/黑体/楷体与本地回退，不依赖 Google Fonts 或其他外部字体服务。不同系统上的字形会略有差异，但离线、快速、可控。

## 授权与内容说明

这个仓库里的代码可以自由修改、扩展和自用。示例随笔仅作为开篇模板，你可以保留、改写或删除；正式发布前，请把 `src/config.ts`、`content/pages/about.md` 以及社交链接中的个人信息换成你真实想公开的内容。

愿这片角落足够安静，也足够长久。

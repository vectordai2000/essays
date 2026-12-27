/**
 * 站点基本信息。改这里，全站的标题、简介和页脚会一起更新。
 */
export const siteConfig = {
  title: 'Vector',
  subtitle: '个人随笔',
  description:
    'Vector 的个人随笔博客。这里不追热点，也不为流量写作，只安静地记录一些关于生活、阅读与思考的片段。',
  author: 'Vector',
  seal: '風',
  language: 'zh-CN',
  locale: 'zh_CN',
  since: 2026,
  github: 'https://github.com/vectordai2000',
  footerNote: '一本公开的私人手记，记录关于生活、阅读与思考的片段。不追热点，安静写作。',
  /**
   * 「联系」页通过 Web3Forms 把来信送到邮箱。
   * access_key 是公开的表单标识（不是密码），与技术博客共用，信件会寄到同一个邮箱。
   * 更换收件邮箱请在 Web3Forms 后台修改，不需要改这里的代码。
   */
  contact: {
    accessKey: '0d7a23dc-1399-47d8-9181-6d9610b4c271',
    subject: '【个人随笔】读者来信',
    fromName: 'Vector · 个人随笔',
  },
  hero: {
    eyebrow: '个人随笔 · 自留地',
    titleLines: ['把一些想法，', '留在'],
    accent: '时间',
    titleEnd: '里。',
    leadLines: [
      '这里不追热点，也不为流量写作。',
      '只把那些在生活里慢慢长出来的念头，',
      '一字一句地记下来，',
      '给自己，也给偶然路过的你。',
    ],
  },
  note: {
    label: '此刻手记',
    lines: ['风过无声，', '落笔有痕。'],
    date: '二〇二六 · 冬',
    seal: '風',
  },
  manifesto: {
    lead: '写作不是为了被看见，',
    rest: '而是为了不让自己悄无声息地消失。',
  },
  defaultQuote: '文字是时间的痕迹，也是写给自己的回信。',
  homeAbout: {
    headingLines: ['不追热点，', '只记录真实经过心里的东西。'],
    paragraphs: [
      '我是一个习惯把事情写下来的人。有些念头在脑海里转了很久，只有落成文字，才算真正被安放。',
      '如果一定要给这里一个定位：它是一本公开的私人手记。没有算法推荐，没有更新 KPI，也不必每句话都正确。你可以随时路过，坐一会儿，然后安静地离开。',
    ],
  },
} as const;

import { hopeTheme } from "vuepress-theme-hope";

const notes = [
  {
    "text": "问成功的人：哪一步差点让你放弃？",
    "link": "/notes/user-friction/"
  },
  {
    "text": "文章只维护一份原稿。",
    "link": "/notes/one-source/"
  },
  {
    "text": "读完先合上，再回原文补缺口。",
    "link": "/notes/active-recall/"
  },
  {
    "text": "让消息保留原始出处。",
    "link": "/notes/source-links/"
  },
  {
    "text": "验收留一段真机录屏。",
    "link": "/notes/device-evidence/"
  },
  {
    "text": "AI 转录先抽查容易出错的地方。",
    "link": "/notes/transcript-check/"
  },
  {
    "text": "先找真正卡住的那一步。",
    "link": "/notes/find-bottleneck/"
  }
];

export default hopeTheme({
  hostname: "https://bianzuilun.github.io",
  author: { name: "扁嘴伦" },
  favicon: "/favicon.svg",
  darkmode: "switch",
  fullscreen: false,
  breadcrumb: true,
  contributors: false,
  lastUpdated: false,
  editLink: false,
  pageInfo: false,
  displayFooter: true,
  copyright: false,
  footer: '框架参考：<a href="https://github.com/rockbenben/LearnData">LearnData</a> · VuePress Theme Hope',
  navbar: [{ text: "笔记", link: "/#精选笔记" }, { text: "RSS", link: "/rss.xml" }],
  sidebar: {
    "/notes/": [{ text: "精选笔记", collapsible: false, children: notes }],
  },
  plugins: {
    blog: true,
    slimsearch: { indexContent: true },
    feed: { rss: true, atom: true },
    sitemap: true,
    comment: false,
    icon: false,
  },
});

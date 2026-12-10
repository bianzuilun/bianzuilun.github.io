import { hopeTheme } from "vuepress-theme-hope";

const site = "https://bianzuilun.github.io/";
const notes = [
  {
    "text": "哪一步让你差点不想继续？",
    "link": "/notes/user-friction/"
  },
  {
    "text": "一篇文章，只留一份改稿的地方",
    "link": "/notes/one-source/"
  },
  {
    "text": "读完先合上书",
    "link": "/notes/active-recall/"
  },
  {
    "text": "每天看几条消息，也要知道它从哪来",
    "link": "/notes/source-links/"
  },
  {
    "text": "把真机验收录下来",
    "link": "/notes/device-evidence/"
  },
  {
    "text": "AI 转录出来的字，先挑几处听一遍",
    "link": "/notes/transcript-check/"
  },
  {
    "text": "先把卡住的那一步弄清楚",
    "link": "/notes/find-bottleneck/"
  }
];

export default hopeTheme({
  hostname: site,
  author: { name: "扁嘴伦" },
  favicon: "/favicon.svg",
  darkmode: "switch",
  fullscreen: false,
  breadcrumb: true,
  contributors: false,
  lastUpdated: false,
  editLink: false,
  pageInfo: false,
  displayFooter: false,
  copyright: false,
  navbar: [{ text: "文章", link: "/#文章" }, { text: "RSS", link: "/rss.xml" }],
  sidebar: {
    "/notes/": [{ text: "文章", collapsible: false, children: notes }],
  },
  plugins: {
    blog: true,
    slimsearch: { indexContent: true },
    feed: { rss: true, atom: true, count: 20 },
    seo: {
      canonical: site,
      jsonLd: (data, page) => {
        if (!/^\/notes\/[^/]+\/$/.test(page.path)) return data;
        const { image, dateModified, ...rest } = data;
        return {
          ...rest,
          "@type": "BlogPosting",
          ...(Array.isArray(image) && image.some(Boolean) ? { image: image.filter(Boolean) } : {}),
          ...(dateModified ? { dateModified } : {}),
        };
      },
    },
    sitemap: true,
    comment: false,
    icon: false,
  },
});

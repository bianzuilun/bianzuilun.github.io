# 扁嘴伦的个人博客

个人博客使用 VuePress、Theme Hope、SlimSearch。正文在 `src/notes`，首页在 `src/README.md`。每篇只维护一份 Markdown。

```sh
npm ci
npm run docs:dev
npm run docs:build
npm run test:browser
```

需要 Node.js 22.18+。浏览器验收可用 `CHROME_PATH` 指定系统 Chrome。构建输出在 `src/.vuepress/dist`；GitHub Pages 从 `gh-pages` 分支根目录发布。构建同时生成 RSS、Atom、站点地图、本地全文搜索和 `llms.txt`。

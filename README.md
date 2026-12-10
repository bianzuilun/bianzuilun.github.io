# 扁嘴伦的个人笔记

用 LearnData 的框架组合：VuePress、VuePress Theme Hope、SlimSearch。仅保留七篇简短笔记。主题为浅水蓝，支持深色模式。搜索索引在构建时从本站正文生成，不接外部搜索服务。没有 Live2D、统计或评论脚本。

## 本地编辑

每条笔记只在 `src/notes/<slug>/README.md` 中维护。首页保留七个导航入口和原有的 `#note-1` 至 `#note-7` 锚点。

```sh
npm ci
npm run docs:dev
npm run docs:build
```

GitHub Pages 仍然从 `gh-pages` 根目录发布构建结果 `src/.vuepress/dist`。本地测试的系统 Chrome 路径可用 `CHROME_PATH` 指定，先构建，再运行 `npm run test:browser`。

## 来源和回滚

- 框架配置参考 [LearnData](https://github.com/rockbenben/LearnData)，原文来源逐条列在笔记下方。
- 改版前旧站备份：`backup/personal-blog-source-20261210` 和 `backup/personal-blog-pages-20261210`。
- 回到上一版：分别撤销 `main` 和 `gh-pages` 的本次提交，不强推。

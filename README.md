# 扁嘴伦的个人笔记

个人博客首页只保留已选的 7 条短笔记。内容只在 `notes.md` 里维护；来源链接指向改版前的固定版本。旧 LearnData 模板、旧文章、第三方脚本和右下角小人不在当前站点中。

## 本地构建

使用 Python 3，无需安装依赖：

```sh
python3 build.py
python3 -m http.server --bind 127.0.0.1 --directory dist 8000
```

在浏览器打开 http://127.0.0.1:8000/ 。GitHub Pages 沿用 `gh-pages` 分支根目录发布，只部署 `dist` 内的文件，不部署源码和备份。新增笔记时，在 `notes.md` 添加编号、加粗标题、正文和末尾来源链接；按条目顺序保留旧编号，以免旧锚点失效。

## 改版前备份

- 原始源码：`backup/personal-blog-source-20261210`
- 原始站点：`backup/personal-blog-pages-20261210`

若要恢复旧版，分别将备份标签对应的文件树作为新的提交恢复到 `main` 和 `gh-pages`，保留历史，不强推。也可以用同次备份的 Git bundle 在空目录恢复。

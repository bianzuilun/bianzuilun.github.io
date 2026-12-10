import { viteBundler } from "@vuepress/bundler-vite";
import { defineUserConfig } from "vuepress";
import { writeFile } from "node:fs/promises";
import theme from "./theme.js";

const title = "扁嘴伦的个人博客";
const description = "关于读书、写作和做软件。这里记下好用的办法，也写写哪些地方值得再确认一遍。";
const site = "https://bianzuilun.github.io/";

export default defineUserConfig({
  base: "/",
  lang: "zh-CN",
  title,
  description,
  bundler: viteBundler({
    viteOptions: { ssr: { noExternal: ["@vuepress/search-helper"] } },
  }),
  shouldPrefetch: false,
  theme,
  plugins: [{
    name: "public-notes-index",
    async onGenerated(app) {
      const notes = app.pages
        .filter(page => /^\/notes\/[^/]+\/$/.test(page.path) && page.filePathRelative?.startsWith("notes/"))
        .sort((a, b) => Number(a.frontmatter.order) - Number(b.frontmatter.order));
      const lines = [
        `# ${title}`, "", `> ${description}`, "",
        "## 文章", "",
        ...notes.map(page => `- [${page.title}](${new URL(page.path, site).href}): ${page.frontmatter.description}`),
        "", "## 订阅", "",
        `- [RSS](${new URL("rss.xml", site).href})`,
        "",
      ];
      await writeFile(app.dir.dest("llms.txt"), lines.join("\n"), "utf8");
    },
  }],
});

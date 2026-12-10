import { viteBundler } from "@vuepress/bundler-vite";
import { defineUserConfig } from "vuepress";
import theme from "./theme.js";

export default defineUserConfig({
  base: "/",
  lang: "zh-CN",
  title: "扁嘴伦的个人笔记",
  description: "从旧博客留下的七条短笔记，关于学习、写作、产品与核验。",
  bundler: viteBundler({
    viteOptions: {
      // SlimSearch's shared client helper imports CSS; Vite must transform it for SSR.
      ssr: { noExternal: ["@vuepress/search-helper"] },
    },
  }),
  shouldPrefetch: false,
  theme,
});

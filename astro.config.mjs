import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";
import { defineConfig } from "astro/config";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";

export default defineConfig({
  site: "https://bhargav2603.github.io",
  output: "static",
  integrations: [
    // Redirect stubs are not content; keep them out of the sitemap.
    sitemap({
      filter: (page) => !["/cv/", "/resume/"].some((path) => page.includes(path)),
    }),
  ],
  // The resume is now the home page; keep old URLs working.
  redirects: {
    "/cv/": "/",
    "/resume/": "/",
  },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      wrap: true,
    },
  },
  trailingSlash: "always",
});

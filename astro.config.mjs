import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://bhargavkcy.github.io",
  output: "static",
  integrations: [
    // Redirect stubs are not content; keep them out of the sitemap.
    sitemap({
      filter: (page) => !["/cv/", "/resume/"].some((path) => page.includes(path)),
    }),
  ],
  // The resume is the home page; keep old URLs working.
  redirects: {
    "/cv/": "/",
    "/resume/": "/",
  },
  trailingSlash: "always",
});

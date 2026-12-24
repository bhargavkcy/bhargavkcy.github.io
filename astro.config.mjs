import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://bhargavkcy.github.io",
  output: "static",
  integrations: [
    // Keep the legacy redirect out of the sitemap.
    sitemap({
      filter: (page) => !page.endsWith("/cv/"),
    }),
  ],
  redirects: {
    "/cv/": "/resume/",
  },
  trailingSlash: "always",
});

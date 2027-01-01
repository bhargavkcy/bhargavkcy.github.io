import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://bhargavkcy.github.io",
  output: "static",
  integrations: [
    // Keep the legacy redirects out of the sitemap.
    sitemap({
      filter: (page) => !/\/(cv|experience|beyond)\/$/.test(page),
    }),
  ],
  redirects: {
    "/cv/": "/resume/",
    "/experience/": "/resume/",
    "/beyond/": "/",
  },
  trailingSlash: "always",
});

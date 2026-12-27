import { defineConfig } from 'astro/config';
import icon from "astro-icon";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://francescobrador.dev",
  integrations: [icon(), sitemap()],
  i18n: {
    defaultLocale: "ca",
    locales: ["ca", "es", "en"],
    routing: {
      prefixDefault: false
    }
  },
  prefetch: true,
  // Keep spaces between inline elements (Astro 7 strips them by default)
  compressHTML: true,
  vite: {
    build: {
      // Keep vendor prefixes for older browsers
      cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4", "ios16.4"],
    },
  },
});
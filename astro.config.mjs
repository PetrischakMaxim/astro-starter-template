// Imports from site-constants keep config clean and editable from one place.
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import compress from "@playform/compress";
import { SITE } from "./site-constants.mjs";

export default defineConfig({
  // Canonical base URL used by sitemap and absolute metadata URLs.
  site: SITE.url,

  // Core integrations observed across projects, kept intentionally lean.
  integrations: [
    sitemap(), // Generates sitemap.xml during build.
    mdx(), // Enables .mdx content support.
    compress({
      CSS: true, // Compress generated CSS assets.
      HTML: true, // Compress generated HTML pages.
      Image: false, // Kept false; image optimization is handled by sharp service.
      JavaScript: true, // Compress generated JS chunks.
      SVG: true, // Compress inline and emitted SVG assets.
    }),
  ],

  vite: {
    // Tailwind v4 Vite plugin is easy to keep or remove per project needs.
    plugins: [tailwindcss()],
    css: {
      preprocessorOptions: {
        scss: {
          // Makes SCSS variables available globally without repetitive imports.
          additionalData: `@use "./src/styles/variables.scss" as *;`,
        },
      },
    },
  },

  // Built-in sharp image service for optimized image handling.
  image: {
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
  },
});
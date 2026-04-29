# Package Reference (from analyzed Astro projects in `D:\projects`)

> This file lists packages found across your Astro projects, the highest stable version found, purpose, and official docs.

## Core packages (recommended in starter)

| Package | Highest stable version found | Purpose | Docs |
|---|---:|---|---|
| `astro` | `6.1.10` | Astro framework core | https://docs.astro.build |
| `@astrojs/sitemap` | `3.7.2` | Sitemap generation for SEO | https://docs.astro.build/en/guides/integrations-guide/sitemap/ |
| `@astrojs/mdx` | `5.0.4` | MDX content support | https://docs.astro.build/en/guides/integrations-guide/mdx/ |
| `@astrojs/rss` | `4.0.18` | RSS feed generation | https://docs.astro.build/en/guides/rss/ |
| `@playform/compress` | `0.2.2` | Build output compression | https://www.npmjs.com/package/@playform/compress |
| `@tailwindcss/vite` | `4.2.4` | Tailwind v4 Vite plugin | https://tailwindcss.com/docs/installation/using-vite |
| `tailwindcss` | `4.2.4` | Utility-first CSS framework | https://tailwindcss.com/docs |
| `tailwind-merge` | `3.5.0` | Merge Tailwind class strings safely | https://github.com/dcastil/tailwind-merge |
| `sass` | `1.99.0` | SCSS compiler | https://sass-lang.com/documentation/ |
| `sharp` | `0.34.3` | Image processing for Astro image service | https://sharp.pixelplumbing.com/ |
| `astro-seo` | `1.1.0` | SEO component helpers | https://github.com/jonasmerlin/astro-seo |
| `lighthouse` | `13.0.1` | Performance/SEO audits | https://developer.chrome.com/docs/lighthouse |
| `w3c-html-validator` | `2.2.0` | HTML validation in CI/scripts | https://www.npmjs.com/package/w3c-html-validator |
| `yup` | `1.7.1` | Data validation schemas | https://github.com/jquense/yup |

## Optional packages (used in some projects)

| Package | Highest stable version found | Typical usage | Docs |
|---|---:|---|---|
| `@tailwindcss/forms` | `0.5.11` | Better default form styling | https://github.com/tailwindlabs/tailwindcss-forms |
| `@tailwindcss/typography` | `0.5.16` | Rich prose/blog content styles | https://github.com/tailwindlabs/tailwindcss-typography |
| `@tabler/icons` | `3.41.1` | SVG icon set | https://tabler.io/icons |
| `swiper` | `12.0.2` | Carousels/sliders | https://swiperjs.com/ |
| `lite-youtube-embed` | `0.3.3` | Lightweight YouTube embeds | https://github.com/paulirish/lite-youtube-embed |
| `reading-time` | `1.5.0` | Blog read-time calculation | https://www.npmjs.com/package/reading-time |
| `tw-animate-css` | `1.4.0` | Tailwind animation utilities | https://www.npmjs.com/package/tw-animate-css |
| `tailwind-variants` | `3.2.2` | Variant-driven component class generation | https://www.tailwind-variants.org/ |
| `linkinator` | `7.6.1` | Link checking in build output | https://www.npmjs.com/package/linkinator |
| `@astrojs/react` | `4.4.0` | React components in Astro | https://docs.astro.build/en/guides/integrations-guide/react/ |
| `@astrojs/netlify` | `6.5.13` | Netlify adapter | https://docs.astro.build/en/guides/integrations-guide/netlify/ |
| `@astrojs/node` | `5.0.0` | Node adapter (SSR) | https://docs.astro.build/en/guides/integrations-guide/node/ |
| `astro-icon` | `1.1.5` | Icon component integration | https://www.astroicon.dev/ |
| `astro-auto-import` | `0.4.5` | Auto-imports for components/utils | https://www.npmjs.com/package/astro-auto-import |
| `@keystatic/astro` | `5.0.6` | Keystatic CMS integration | https://keystatic.com/docs/astro |
| `@keystatic/core` | `0.5.48` | Keystatic core package | https://keystatic.com/docs/core |

## Shared script patterns found

- `dev`, `build`, `preview`, `astro`
- `build:seo` + URL normalization script
- `validate:w3c` / `validate-html` post-build validation
- `pagespeed` via Lighthouse
- `check:links` / `seo-check` via Linkinator
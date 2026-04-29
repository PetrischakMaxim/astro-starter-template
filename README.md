# Astro Starter Template

> ⚠️ This starter template is currently in development.

Performance-first Astro starter with Tailwind CSS, SCSS, SEO, and Lighthouse built in.

## PageSpeed

- Target: **95+** (depends on project content and integrations)

## Stack

- Astro 6.x (SSG)
- Tailwind CSS 4.x
- SCSS (7-1 architecture + mixins)
- `astro-seo`
- `@playform/compress`
- Sharp (image optimization)
- Lighthouse

## Quick Start

```bash
git clone https://github.com/PetrischakMaxim/astro-starter-template
cd astro-starter-template
npm install
npm run dev
```

## Scripts

| Command | Action |
|---------|--------|
| `npm run dev` | Start dev server |
| `npm run build` | Build production version |
| `npm run preview` | Preview built site locally |
| `npm run validate:w3c` | Validate HTML in `dist` |
| `npm run pagespeed` | Run Lighthouse and save report to `reports/lighthouse.html` |
| `npm run check:links` | Check links in `dist` |
| `npm run generate:skills` | Generate `docs/skills.md` from `.agents/skills` |

## Optional packages

- Also check `docs/packages/optional.md` for SSR adapters

## Docs

- `docs/styles/tailwind-scss-workflow.md` — Tailwind + SCSS workflow

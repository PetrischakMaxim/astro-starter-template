# Optional Packages Guide

> Install only what each project needs to keep the starter lean.

## UI and Styling

### `@tailwindcss/forms` (`0.5.11`)
- Install: `npm install @tailwindcss/forms@0.5.11`
- When to use: Projects with multiple forms needing clean default styling.
- Docs: https://github.com/tailwindlabs/tailwindcss-forms
- Example from your projects: Used in `atlas-demo\atlas`, `cryptowalletatlas.com`, and `blue-binary`.

### `@tailwindcss/typography` (`0.5.16`)
- Install: `npm install @tailwindcss/typography@0.5.16`
- When to use: Blog/article pages with rich markdown/MDX content.
- Docs: https://github.com/tailwindlabs/tailwindcss-typography
- Example from your projects: Used in `YFT\cyphertrade.com\frontend` and `YFT\yourfintech.com\frontend`.

### `tailwind-variants` (`3.2.2`)
- Install: `npm install tailwind-variants@3.2.2`
- When to use: Reusable UI components with multiple style variants.
- Docs: https://www.tailwind-variants.org/
- Example from your projects: Used in `blue-binary`, `blue-belt`, `fast-force`, and `atlas-demo\atlas`.

### `tw-animate-css` (`1.4.0`)
- Install: `npm install tw-animate-css@1.4.0`
- When to use: Utility-driven enter/exit transitions and simple motion.
- Docs: https://www.npmjs.com/package/tw-animate-css
- Example from your projects: Used in `blue-binary`, `blue-belt`, `fast-force`, and `atlas-demo\atlas`.

## Content and Media

### `@tabler/icons` (`3.41.1`)
- Install: `npm install @tabler/icons@3.41.1`
- When to use: Project needs a consistent SVG icon library.
- Docs: https://tabler.io/icons
- Example from your projects: Used in `blue-binary`, `blue-belt`, `fast-force`, `atlas-demo\atlas`, and `cryptowalletatlas.com`.

### `swiper` (`12.0.2`)
- Install: `npm install swiper@12.0.2`
- When to use: Hero/content sliders or carousel UI sections.
- Docs: https://swiperjs.com/
- Example from your projects: Used in `atlas-demo\atlas`; version `11.x` is also used in YFT projects.

### `lite-youtube-embed` (`0.3.3`)
- Install: `npm install lite-youtube-embed@0.3.3`
- When to use: Fast-loading YouTube embeds with better performance than iframes.
- Docs: https://github.com/paulirish/lite-youtube-embed
- Example from your projects: Used in `YFT\cyphertrade.com\frontend` and `YFT\yourfintech.com\frontend`.

### `reading-time` (`1.5.0`)
- Install: `npm install reading-time@1.5.0`
- When to use: Blog/article cards and post pages showing estimated read time.
- Docs: https://www.npmjs.com/package/reading-time
- Example from your projects: Used in `cryptowalletatlas.com` and both YFT frontends.

## Quality and Validation

### `linkinator` (`7.6.1`)
- Install: `npm install -D linkinator@7.6.1`
- When to use: Pre-launch or CI link checks on generated `dist` files.
- Docs: https://www.npmjs.com/package/linkinator
- Example from your projects: Used in `YFT\yourfintech.com\frontend` (`seo-check`) and as optional in other Astro projects.

### `lighthouse` (`13.0.1`)
- Install: `npm install -D lighthouse@13.0.1`
- When to use: Performance/SEO best-practice audits during QA.
- Docs: https://developer.chrome.com/docs/lighthouse
- Example from your projects: Used in `blue-binary`, `fast-force`, and YFT projects via `pagespeed` scripts.
# Tailwind + SCSS Workflow Guide

> Practical rules for mixing utility-first Tailwind with custom SCSS in this Astro starter.

## Why this hybrid approach

- Use **Tailwind** for fast layout and common UI utilities.
- Use **SCSS** for reusable architecture, tokens, and complex selectors that are hard to express with utilities only.
- Keep both layers clean so the project stays easy to extend or simplify.

## Current project style loading order

From `src/components/BaseHead.astro`:

```astro
import "@styles/global.css";
import "@styles/scss/main.scss";
```

And `src/styles/global.css` contains:

```css
@import "tailwindcss";
```

- Tailwind is loaded from a dedicated CSS entry file (`global.css`).
- Custom SCSS (`7-1` structure) is loaded via `scss/main.scss`.
- Import order in `BaseHead.astro` keeps Tailwind first, then SCSS.
- Result: Tailwind utilities are always generated and available, while SCSS can add base styles and controlled overrides.

## Responsibility split (recommended)

### Use Tailwind for

- Spacing, sizing, flex/grid layout.
- Typography scale and common visual utilities.
- Responsive behavior (`sm:`, `md:`, `lg:`) and state variants (`hover:`, `focus:`).
- Quick UI iteration directly in `.astro` markup.

### Use SCSS for

- Design tokens (colors, spacing aliases, z-index maps, shadows) in `scss/abstracts`.
- Mixins/functions and reusable style logic.
- Complex component styling (pseudo-elements, chained states, nested structures).
- Theme-level rules and controlled overrides.

## How to avoid conflicts

1. Do not set the same property in both places for the same element unless override is intentional.
2. If a component is mostly utility-based, keep SCSS minimal and focused on complex parts only.
3. If a component is large/reusable, prefer a semantic SCSS class (example: `.card`, `.hero`, `.navbar`) and optionally compose with Tailwind utilities.
4. Keep specificity low in SCSS; avoid deep nesting.
5. Keep SCSS organized in the existing `7-1` layers:
   - `abstracts`, `base`, `layout`, `components`, `pages`, `themes`, `vendors`.

## Quick decision matrix

- Can this be done with a few utility classes? → **Tailwind**.
- Is there repeated style logic or component complexity? → **SCSS**.
- Need both speed and structure? → **Hybrid** (Tailwind for layout, SCSS for complex internals).

## Suggested team rules (short version)

- Default to Tailwind for page composition.
- Use SCSS when utilities reduce readability or create duplication.
- Place new reusable styling in the correct SCSS layer, not in random files.
- Keep page-specific tweaks in `scss/pages`.
- Put third-party library adjustments in `scss/vendors`.

## Maintenance note

- `scss/main.scss` already uses modern `@use`-based imports across the `7-1` layers.
- Keep Tailwind import isolated in `global.css` and avoid moving it back into SCSS entry files.
- If you add PostCSS optimizations (for example PurgeCSS), always verify that dynamic Tailwind classes are not removed.

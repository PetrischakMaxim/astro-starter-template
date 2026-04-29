# Pre-launch Checklist (Astro projects)

> This checklist is based on recurring patterns found across your Astro projects.

## 1) SEO

- [ ] Set final values in `site-constants.mjs` (`name`, `url`, `description`, `social`).
- [ ] Verify unique `<title>` and `<meta name="description">` per important page.
- [ ] Confirm canonical URLs are correct and use one domain variant (https preferred).
- [ ] Confirm Open Graph/Twitter tags resolve valid titles, descriptions, and image URLs.
- [ ] Run `npm run build` and verify `sitemap.xml` is generated and valid.
- [ ] If blog/news exists, verify RSS feed generation and feed URL submission.

## 2) Performance

- [ ] Run `npm run pagespeed` and save report to `reports/lighthouse.html`.
- [ ] Confirm image optimization is enabled via Sharp (`astro.config.mjs` image service).
- [ ] Keep `@playform/compress` enabled for HTML/CSS/JS/SVG in production builds.
- [ ] Remove unused scripts/integrations/packages to keep the project lean.
- [ ] Check CSS output size and remove dead styles/components where possible.

## 3) Accessibility (a11y)

- [ ] Ensure one `<h1>` per page and logical heading hierarchy.
- [ ] Check color contrast for text, links, buttons, and form controls.
- [ ] Verify all images/icons have meaningful `alt` text or are marked decorative.
- [ ] Confirm keyboard navigation and visible focus states for interactive elements.
- [ ] Validate forms have labels, error messages, and accessible descriptions.

## 4) Cross-browser + Mobile

- [ ] Test latest Chrome, Firefox, Safari, and Edge for key routes.
- [ ] Test mobile breakpoints (small, medium, large) for layout overflows.
- [ ] Verify font loading fallback behavior and no layout shifts from web fonts.
- [ ] Validate touch interactions (menus, sliders, forms) on real device/emulator.

## 5) QA + Validation

- [ ] Run `npm run validate:w3c` and resolve critical HTML issues.
- [ ] Run `npm run check:links` after build and fix broken internal/external links.
- [ ] Confirm all scripts in `package.json` work in CI/local environment.

## 6) Analytics + Tracking

- [ ] Add analytics provider snippet (GA4, Plausible, etc.) in layout/head.
- [ ] Verify consent/cookie behavior if tracking is enabled.
- [ ] Track core conversion events (contact submit, signup, purchase, etc.).
- [ ] Verify events are visible in analytics dashboard after deployment.
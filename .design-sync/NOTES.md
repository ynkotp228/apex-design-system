# design-sync notes — apex-design-system

Durable learnings for future syncs. First sync: 2026-07-11.

## Setup facts
- **Shape:** storybook. Config in `.storybook/`, reference built to `.design-sync/sb-reference`.
- **Entry:** `dist/index.js` (built by `npm run build` / vite lib mode). This is the DS's own source repo, so `node_modules/apex-design-system` doesn't exist — the `--entry`/`cfg.entry` flag is required.
- **Global:** `window.ApexDesignSystem`.
- **Node:** v24; npm (package-lock.json). Deps already installed.

## [GENERAL] CSS ships via `[CSS_FROM_STORYBOOK]` — intentional
- The package's real CSS is `dist/apex-design-system.css` (531 KB, Tailwind v4 output with **base64-inlined fonts**), exported as `./styles.css`. The converter's default sidecar lookup (`dist/index.css`) misses it, so it falls back to scraping the **compiled** CSS out of `sb-reference` (36 KB) and externalizing the fonts into `fonts/`.
- These are equivalent: scraped CSS = dist CSS minus inlined fonts (fonts moved to `fonts/`, 10 @font-face rules, url()s rewritten). We keep the scraped path because it's the exact CSS the storybook oracle renders with → guaranteed grading consistency, and it avoids shipping a 531 KB base64 blob. **Do not** set `cfg.cssEntry` unless the storybook fallback stops firing.
- The `[CSS_ASSETS]` warning is fonts-only here (no images in the CSS) → benign; fonts are handled by extractFonts.

## [GENERAL] Cyrillic fonts are load-bearing
- All content is Ukrainian (Cyrillic). Fonts: **Playfair Display** (display/headings) + **Inter** (sans/body), Latin + Cyrillic subsets, bundled via `@fontsource`. Verified rendering correctly on both panels (Hero "Apex Detailing" serif + all Cyrillic body text). `[FONT_MISSING]` is the check the compare oracle can't see — keep both subsets in `fonts/`.

## [GENERAL] Images are inline SVG data URIs
- `src/stories/placeholders.ts` generates all preview images as inline SVG data URIs (self-contained, no remote hosts). No `[ASSETS_BLOCKED]` risk; no CDN dependency.

## Styling idiom
- Tailwind v4 (`@theme` tokens in `src/styles.css`) + authored component classes in `@layer components`: `.btn-primary` / `.btn-outline` / `.btn-ghost`, `.field` / `.field-label` / `.field-error`, `.hero` / `.hero__bg` / `.hero__content`, `.container-x`, `.section-title`, `.section-eyebrow`, `.media-bg`. Tokens: `--color-cobalt-*` (accents/CTAs), `--color-carbon-*` (text/dark), `--color-clinic-*` (surfaces), `--font-display`, `--font-sans`.

## Component-specific
- **Button / Outline story** → graded `close`, not a defect. `.btn-outline` is white-on-transparent for dark/hero backgrounds; the story declares `backgrounds: carbon` but neither the storybook nor the preview isolated `?story=` capture applies it, so it renders faint on storybook's off-white clinic page and invisible on the preview's white page. Other 4 Button variants match exactly. Do NOT own a dark-backdrop Button preview to "fix" it — that would permanently diverge from the oracle and false-mismatch every re-sync.
- **SiteHeader** → `[GRID_OVERFLOW] wide`; `cfg.overrides.SiteHeader.cardMode: "column"` applied (presentation-only, grades carry).
- **Container** → no story, so the storybook shape does not sync it (layout primitive; only storied components become components). Expected, not a miss.

## Re-sync risks (watch-list for the next run)
- CSS relies on the `[CSS_FROM_STORYBOOK]` fallback (see above). If a future build adds `dist/index.css` or changes the storybook, re-verify the scraped CSS still covers every component class.
- Button/Outline is an accepted `close` for a framing reason — re-confirm it's still just the background, not a real regression.
- Cyrillic subsets must stay in `fonts/`; a font drop is invisible to the compare oracle.

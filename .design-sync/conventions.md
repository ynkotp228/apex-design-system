# Apex Detailing — design system conventions

Apex Detailing is a React component library for a Ukrainian-language automotive
detailing studio (content is Cyrillic; the bundled fonts cover it). Compiled
components are exposed on `window.ApexDesignSystem` and imported from the
`apex-design-system` package. The design language is a dark, cobalt-blue-accented
look on light "clinic" surfaces, with Playfair Display headings and Inter body.

## Setup — one stylesheet, no provider
There is **no ThemeProvider, context, or wrapper component**. Load the stylesheet
once at the app root — it carries the fonts, the design tokens, and every
component's styles — then use components directly:

```jsx
import "apex-design-system/styles.css";        // fonts + tokens + component classes
import { Hero, Button, ServiceCard } from "apex-design-system";
```

Components render fully styled with nothing else mounted.

## Styling idiom — two layers, use both
**1. Style components through their props**, never by overriding internals. The
design language rides on props, e.g. Button:

```jsx
<Button variant="primary">Онлайн запис</Button>   {/* primary | outline | ghost */}
```

`outline` is white-on-transparent — use it only over dark/hero backgrounds.
Form fields (`TextField`, `SelectField`) take `label` / `error` / `placeholder`
and render their own `.field` styling. Read each component's `.prompt.md` and
`.d.ts` for its exact API before composing it.

**2. For your own layout glue, use the design tokens and the authored classes.**
Do NOT assume arbitrary Tailwind utilities exist — `_ds_bundle.css` is a
*compiled* build containing only what the library uses. The reliable vocabulary:

Design tokens (CSS variables on `:root`, always resolvable via `var(--…)`):
- Colors: `--color-cobalt-{100,500,600,700}` (accents/CTAs), `--color-carbon-{700,800,900}` (text / dark blocks), `--color-clinic-{50,100,200}` (light surfaces)
- Fonts: `--font-display` (Playfair Display, headings), `--font-sans` (Inter, body)

Authored classes for page scaffolding:
- `.container-x` — centered max-width content column with responsive padding
- `.section-title` (Playfair heading) · `.section-eyebrow` (cobalt uppercase kicker)
- `.btn-primary` / `.btn-outline` / `.btn-ghost` — button styles (or just use `<Button>`)
- `.field` / `.field-label` / `.field-error` — form-control styles
- `.hero` / `.hero__content` · `.media-bg` — full-bleed background sections

Idiomatic composition — library components for the parts, tokens + authored
classes for your own layout:

```jsx
<section style={{ background: "var(--color-clinic-100)", fontFamily: "var(--font-sans)" }}>
  <div className="container-x">
    <p className="section-eyebrow">Послуги</p>
    <h2 className="section-title">Що ми пропонуємо</h2>
    <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(2, 1fr)" }}>
      <ServiceCard title="Нанокераміка 9H" price="від 6 500 ₴" duration="~8 год"
        shortDesc="Молекулярний захист лаку з екстремальним блиском." />
    </div>
  </div>
</section>
```

## Where the truth lives
Before styling, read the bound `styles.css` and its `@import`s: `_ds_bundle.css`
(tokens + component classes) and `fonts/fonts.css`. Per component, read
`components/<group>/<Name>/<Name>.prompt.md` (usage + examples) and `<Name>.d.ts`
(prop contract) — they are the authority on each component's real API.

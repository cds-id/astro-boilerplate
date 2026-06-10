---
name: apply-design-system
description: How to apply and extend the design system in this repo - tokens, brand config, color/typography rules, and the decision flow for building any new UI. Read this before creating components or changing visual design.
---

# Apply the design system

Read this before building any UI in this repo. It defines where design lives,
how to extend it, and the decision flow that keeps things consistent and the
audit green.

## Where design lives

- **Design tokens**: `src/styles/global.css` under `@theme` (Tailwind v4).
  Colors (`--color-primary`, `--color-accent`, `--color-muted`, ...), fonts.
  Change a token here and it propagates everywhere. Never hardcode hex values
  in components; use the token-backed Tailwind classes (`text-primary`,
  `bg-surface`, etc.).
- **Brand**: `src/lib/site.ts` (`SITE.brand`, `SITE.name`, `SITE.url`,
  `SITE.defaultOgImage`, `SITE.twitterHandle`). Brand name, URLs, and social
  metadata are defined ONCE here. Never hardcode a brand name in markup; import
  `SITE` and use `SITE.brand`.
- **Variant definitions**: `src/lib/variants/` (shared `cva` defs reused by
  `.astro` and `.tsx`).
- **Primitives**: `src/components/ui/` (Button, Card, Badge, Input, Spinner).
- **Copy / i18n**: `src/i18n/en.json` + `id.json`. User-facing text is a
  translation key, never a hardcoded string in markup.

## Decision flow for any new UI

1. **Does a primitive already exist?** Reuse it. Compose primitives in a
   `sections/` component before building anything new.
2. **Need a new visual building block, no interactivity?** Add a `.astro`
   primitive -> follow the `add-ui-primitive` skill.
3. **Need interactivity (state, events, live data)?** Add a React island ->
   follow the `add-island` skill. Share styles via `src/lib/variants` so the
   island and any `.astro` twin never drift.
4. **Need new content (docs/blog)?** Add markdown -> follow the
   `add-content-doc` skill.
5. **Always** finish with the `keep-audit-green` checks.

## Color rules

- Use existing tokens first. If you truly need a new color, add it to `@theme`
  in `global.css` as `--color-<name>`, then use `text-<name>` / `bg-<name>`.
- Maintain text contrast >= 4.5:1. The audit fails otherwise (see how the
  `accent` badge was darkened to `bg-amber-100 text-amber-900`).
- One accent color, used sparingly. Do not introduce competing accents.

## Typography

- Body text via the `--font-sans` token. Hierarchy through size + weight,
  not new fonts.
- Keep body line length readable (~65-75ch); use `max-w-*` on prose containers.

## Theming / rebranding this starter

To rebrand for a new project:

1. Edit `SITE.brand` (and `name`, `url`, social) in `src/lib/site.ts`.
2. Edit color tokens in `src/styles/global.css` `@theme`.
3. Replace `public/og-default.png` and `public/favicon.svg`.
4. Update `src/i18n/*.json` copy.
   That's the entire brand surface. No component edits required.

## Do not

- Hardcode a brand name, hex color, or user-facing string in a component.
- Add a CSS file per component; everything is Tailwind + tokens.
- Duplicate a variant in two places; define once in `src/lib/variants`.
- Reach for a React island when a `.astro` primitive would do.

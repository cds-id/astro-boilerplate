# AGENTS.md — Working in @cds/astro-starter

This file is the contract for any agent or developer touching this repo.
Follow it and the Lighthouse audit stays green for everyone.

## Stack

- Astro 5 (SSR, `output: "server"`, `@astrojs/node` standalone)
- React 19 islands, Tailwind v4, TypeScript strict
- nanostores + @nanostores/query for island state and data
- class-variance-authority + `cn()` for component variants

## The rules (non-negotiable)

0. **Before building or restyling any UI, read
   `.agents/skills/apply-design-system`.** It defines where tokens, brand, and
   variants live, and the decision flow for every UI change. Design tokens are
   in `src/styles/global.css` (`@theme`); brand/URLs/social are in
   `src/lib/site.ts` (`SITE.brand`). Never hardcode a brand name, hex color, or
   user-facing string in a component.
1. **Primitives are `.astro` first.** Add UI primitives to `src/components/ui`
   as `.astro` files using `cva`. They ship zero JS. See
   `.agents/skills/add-ui-primitive`.
2. **Only `src/components/islands` ships JS.** Reach for a React island only
   when you need interactivity. See `.agents/skills/add-island`.
3. **Prefer `client:visible` / `client:idle`** over `client:load` so JS stays
   off the critical path.
4. **Islands never fetch inline.** They read from `src/stores`. Data fetchers
   are singletons in `src/stores/query.ts` (shared cache across islands).
5. **Always merge the `class`/`className` prop last through `cn()`** so callers
   can override.
6. **Content lives in `src/content/docs`** as markdown. It is served as HTML to
   browsers and raw markdown to agents via `src/middleware.ts`. See
   `.agents/skills/add-content-doc`.
7. **Marketing pages set `export const prerender = true`.** Dynamic/negotiated
   routes set `prerender = false`.
8. **Run `bun run build` and the Lighthouse audit (chrome-devtools MCP)
   before claiming done.** See `.agents/skills/keep-audit-green`.

## Quick commands

```bash
bun dev          # dev server
bun run build    # prebuild generates llms.txt, then astro build
bun run lint     # eslint
bun run format   # prettier
# audit: run Lighthouse via chrome-devtools MCP (see keep-audit-green skill)
```

## Layout

- `src/components/ui` — primitives (zero JS)
- `src/components/sections` — composite blocks
- `src/components/islands` — React, hydrated
- `src/lib` — `cn()` + shared cva variants
- `src/stores` — client state + data fetchers
- `src/content` — markdown collections
- `src/middleware.ts` — Accept negotiation
- `scripts/gen-llms.mjs` — llms.txt generator

See `docs/ARCHITECTURE.md` and `docs/CONVENTIONS.md` for the why.

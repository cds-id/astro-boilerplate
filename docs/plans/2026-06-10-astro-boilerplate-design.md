# Astro Boilerplate Redesign — Clean Architecture, Reusable Components, Markdown Negotiation, AI Skills

Date: 2026-06-10
Package: `@cds/astro-starter` (renamed from `kca-fe`)

## Goal

Turn the current Astro starter into a production-grade boilerplate with:

- Clean, layered code architecture
- Reusable, variant-driven component system (own pattern, shadcn-inspired)
- Tailwind v4 (kept)
- SSR via Node adapter so middleware runs at request time
- Content negotiation: same URL serves rendered HTML to browsers, raw Markdown to AI agents
- `llms.txt` (+ optional `llms-full.txt`)
- Client-side fetch/state stack chosen for Astro islands
- Green Lighthouse/a11y audit for everyone
- AI-agent skills + docs layer so beginners and agents follow the rules and keep audit green
- README

## Decisions (locked)

| #   | Decision             | Choice                                                                  |
| --- | -------------------- | ----------------------------------------------------------------------- |
| 1   | Component strategy   | Own component system, shadcn-inspired (cva + cn), Astro-native          |
| 2   | Authoring convention | `.astro`-first + `cva`; React island only when interactive              |
| 3   | Content source       | Hybrid: marketing pages stay `.astro`; content collection for docs/blog |
| 4   | Rendering            | SSR (`output: "server"`) + per-page `prerender = true` for marketing    |
| 5   | Adapter              | `@astrojs/node` (^10.0.4), standalone — portable                        |
| 6   | Client fetch/state   | `nanostores` + `@nanostores/react` + `@nanostores/query`                |
| 7   | Tailwind             | v4 kept (`tailwindcss` + `@tailwindcss/vite`)                           |

## Section 1 — Architecture & Folder Structure

Rendering model: Astro 5 SSR via `@astrojs/node` standalone. Default `output: "server"`. Marketing pages opt into `export const prerender = true` (static HTML at build). Content + negotiated routes render on-demand so middleware runs per request.

```
src/
  components/
    ui/              # primitives, .astro-first + cva (Button, Card, Badge, Input...)
    sections/        # composite page blocks (Hero, Navbar, Footer)
    islands/         # React, interactive only (client:* hydrated)
  lib/
    utils.ts         # cn() = clsx + tailwind-merge
    variants/        # shared cva variant defs (reusable by .astro AND .tsx)
  stores/            # nanostores: ui.ts (state), query.ts (data fetchers)
  content/           # content collections (docs/blog) -> md/mdx source
  content.config.ts  # collection schemas (Astro 5 location)
  i18n/              # existing translations (en, id)
  layouts/
  middleware.ts      # content negotiation (Accept: text/markdown)
  env.d.ts           # App.Locals typing (prefersMarkdown)
  pages/
    [...]            # marketing .astro (prerender), content routes, .md endpoints
public/
  llms.txt           # generated index of md-available routes
scripts/
  gen-llms.mjs       # build-time llms.txt generator
.agents/
  AGENTS.md          # repo contract for agents/humans
  skills/...         # task skills
docs/
  ARCHITECTURE.md
  CONVENTIONS.md
PRODUCT.md / DESIGN.md   # impeccable design context
README.md
```

Separation of concerns:

- `ui/` — pure presentational, variant-driven, no stores/fetches
- `sections/` — compose `ui/` primitives, own layout
- `islands/` — only thing that ships JS; isolated, explicitly hydrated
- `stores/` — single source of client state/data, imported by islands
- `lib/` — framework-agnostic helpers

## Section 2 — Component System (cva + cn)

`lib/utils.ts`:

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

Primitive rule — `.astro` first. Variants via `cva`. `Button.astro` example:

```astro
---
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const button = cva(
  "inline-flex items-center justify-center rounded-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-white hover:bg-primary-dark",
        secondary:
          "border-2 border-primary text-primary hover:bg-primary hover:text-white",
        ghost: "text-primary hover:bg-primary/10",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-8 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Props = VariantProps<typeof button> & { href?: string; class?: string };
const { variant, size, href, class: className, ...rest } = Astro.props;
const cls = cn(button({ variant, size }), className);
const Tag = href ? "a" : "button";
---

<Tag class={cls} href={href} {...rest}><slot /></Tag>
```

Zero JS shipped. Same `cva` def (place shared ones in `lib/variants/`) reused by a React island when interactivity needed.

Rules enforced:

- primitives never import stores or fetch
- `class` prop merged through `cn()` last (override-friendly)
- no inline class soup — all variants in `cva`

Migrate existing `components/ui/Button.tsx` -> `Button.astro`. Keep a `.tsx` variant only if an island truly needs it (importing the shared variant fn).

## Section 3 — State + Data Layer & Island Pattern

Island problem: each React island is a separate tree; one `QueryClientProvider` does NOT wrap all islands. nanostores singletons solve this natively (no provider tree, shared cache).

`stores/ui.ts`:

```ts
import { atom } from "nanostores";
export const $mobileMenuOpen = atom(false);
export const $theme = atom<"light" | "dark">("light");
```

`stores/query.ts` (`@nanostores/query`):

```ts
import { nanoquery } from "@nanostores/query";

export const [createFetcherStore, createMutatorStore] = nanoquery({
  fetcher: async (...keys) =>
    fetch(keys.join("")).then((r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.json();
    }),
});

export const $posts = createFetcherStore<Post[]>(["/api/posts/"]);
```

Island (`components/islands/PostList.tsx`):

```tsx
import { useStore } from "@nanostores/react";
import { $posts } from "@/stores/query";

export default function PostList() {
  const { data, loading, error } = useStore($posts);
  if (loading) return <Skeleton />;
  if (error) return <ErrorState message={error.message} />;
  return (
    <ul>
      {data?.map((p) => (
        <li key={p.id}>{p.title}</li>
      ))}
    </ul>
  );
}
```

Hydrate: `<PostList client:visible />`.

Rules:

- only `islands/` ship JS; prefer `client:visible` / `client:idle` over `client:load`
- islands read data ONLY from stores, never inline fetch
- every fetcher handles loading/error
- keep hydration off the critical path for green audit

## Section 4 — Negotiation, llms.txt, Content Collections, AI Skills

`src/content.config.ts`:

```ts
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const docs = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/docs" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().default(0),
  }),
});
export const collections = { docs };
```

`src/middleware.ts`: q-value/specificity-aware `Accept` parser (RFC 9110 §12.5.1: specific ranges override less specific regardless of q; honors `q=0` rejection). Sets `ctx.locals.prefersMarkdown`, appends `Vary: Accept`.

`src/env.d.ts`:

```ts
declare namespace App {
  interface Locals {
    prefersMarkdown: boolean;
  }
}
```

Content route branch (`prerender = false`): markdown-preferring agents get `text/markdown; charset=utf-8` raw body; browsers get rendered HTML. Marketing pages keep `prerender = true`.

Verify:

```
curl -sI -H "Accept: text/markdown" http://localhost:4321/docs/getting-started/
# Content-Type: text/markdown; charset=utf-8
# Vary: Accept
```

`scripts/gen-llms.mjs`: build-time generator listing each doc route + its `.md` URL per the llms.txt spec; optional `llms-full.txt` with concatenated content. Wired into `astro build`.

AI Agent Skills layer:

```
.agents/
  AGENTS.md            # entry: how to work here, the rules (also as CLAUDE.md)
  skills/
    add-ui-primitive/SKILL.md
    add-island/SKILL.md
    add-content-doc/SKILL.md
    keep-audit-green/SKILL.md
docs/
  ARCHITECTURE.md
  CONVENTIONS.md
```

`AGENTS.md` is the contract: primitives are `.astro`+cva, only `islands/` ship JS, prefer `client:visible`, run `npm run audit` before done. Beginners + agents follow the same rules -> audit stays green.

Green audit tooling: add a Lighthouse CI (or `@lhci/cli`) script `npm run audit`; document budget in `keep-audit-green`.

## Dependency Audit

- Tailwind v4 confirmed consistent (`tailwindcss@4.2.1` + `@tailwindcss/vite@4.2.1`). KEEP.
- CONFLICT: `@astrojs/tailwind@6.0.2` — peer `tailwindcss@^3`, pulls v3 toolchain (autoprefixer/postcss). Zero usage in code/config. REMOVE.
- Astro 5.18 + React 19 + `@astrojs/react@4.4.2` aligned. No peer issues.

Add (latest, 2026):

- `@astrojs/node@^10.0.4`
- `nanostores@^1`, `@nanostores/react@^1.1.0`, `@nanostores/query` (latest)
- `class-variance-authority` (latest), `tailwind-merge@^3.6.0`, `clsx@^2.1.1`

Rename: package `kca-fe` -> `@cds/astro-starter`.

## Deliverables Checklist

- [ ] Remove `@astrojs/tailwind`; add new deps
- [ ] Rename package to `@cds/astro-starter`
- [ ] `astro.config.mjs`: node adapter, `output: "server"`
- [ ] `lib/utils.ts` (cn), `lib/variants/`
- [ ] Migrate `Button.tsx` -> `Button.astro`; add Card, Badge, Input primitives
- [ ] `stores/ui.ts`, `stores/query.ts`
- [ ] `components/islands/` sample island
- [ ] `content.config.ts` + `src/content/docs/` sample
- [ ] `middleware.ts` + `env.d.ts` (Accept negotiation)
- [ ] `scripts/gen-llms.mjs` wired into build; `public/llms.txt`
- [ ] `.agents/AGENTS.md` + skills; `docs/ARCHITECTURE.md`, `docs/CONVENTIONS.md`
- [ ] `npm run audit` (Lighthouse CI) green
- [ ] README.md
- [ ] Mark marketing pages `prerender = true`

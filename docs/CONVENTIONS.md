# Conventions

## Files and naming

- Primitives: `src/components/ui/<PascalCase>.astro`.
- Islands: `src/components/islands/<PascalCase>.tsx`.
- Shared variants: `src/lib/variants/<kebab>.ts`, exported as
  `<name>Variants`.
- Stores: `src/stores/<area>.ts`; exported atoms prefixed with `$`
  (`$theme`, `$posts`).
- Content: `src/content/docs/<kebab-slug>.md`.

## Components

- `.astro` first. Only create a `.tsx` component when interactivity requires it.
- Variants via `cva`. No inline conditional class strings.
- Always accept and merge `class` (Astro) / `className` (React) LAST through
  `cn()`.
- Spread remaining props onto the root element.

## State and data

- Shared state: nanostores atoms in `src/stores/ui.ts`.
- Data: `@nanostores/query` fetcher stores in `src/stores/query.ts`. One store
  per resource; they are singletons and share cache.
- Islands read from stores; they never `fetch` inline.
- Always handle `loading` and `error`.

## Hydration

- Prefer `client:visible`, then `client:idle`. Use `client:load` only for
  above-the-fold essentials.

## Pages

- Marketing/static: `export const prerender = true`.
- Negotiated/dynamic: `export const prerender = false`.
- Pass `title` and `description` to `BaseLayout`.

## Imports

- Use the `@/` alias (maps to `src/`).

## Before done

- `bun run build` and `bun run lint` pass.
- Lighthouse audit (chrome-devtools MCP) green; see the keep-audit-green skill.

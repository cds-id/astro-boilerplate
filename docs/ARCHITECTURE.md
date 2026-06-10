# Architecture

`@cds/astro-starter` is a server-rendered Astro 5 boilerplate built around a
strict separation between zero-JS presentation and explicitly hydrated
interactivity.

## Rendering model

- `output: "server"` with `@astrojs/node` (standalone). Every request can run
  middleware at request time.
- Marketing pages set `export const prerender = true` and are emitted as static
  HTML at build time, so they cost nothing at runtime.
- Content and negotiated routes set `prerender = false` so the middleware runs
  and can serve raw markdown to agents.

This gives the best of both: static-fast marketing, dynamic negotiation where
it matters.

## Layers

```
ui/        presentational primitives (.astro + cva), zero JS, no data
sections/  composite blocks that arrange primitives
islands/   React, the only JS shipped, hydrated explicitly
stores/    single source of client state + data fetchers
lib/       framework-agnostic helpers (cn) + shared cva variants
content/   markdown source, rendered or served raw
```

Dependencies point downward only: `sections` use `ui`; `islands` use `stores`
and `lib`; `ui` and `lib` depend on nothing in the app.

## The island problem and why nanostores

Each React island mounts as its own React tree. A single
`QueryClientProvider` cannot wrap them all, so a naive react-query setup gives
each island a separate cache. nanostores atoms and `@nanostores/query` fetcher
stores are module singletons: importing the same store in two islands shares
one piece of state and one cache, with no provider tree. This is lighter and
keeps the hydration cost low, which protects the audit score.

## Content negotiation

`src/middleware.ts` parses the `Accept` header (RFC 9110 §12.5.1 aware: most
specific media range wins, `q=0` is rejection, ties break on client order) and
sets `Astro.locals.prefersMarkdown`. The `/docs/[slug]/` route branches on it:
agents get `text/markdown`, browsers get rendered HTML. Every response gets
`Vary: Accept` so caches stay correct.

## llms.txt

`scripts/gen-llms.mjs` runs in `prebuild`, reading the docs collection and
emitting `public/llms.txt` (index) and `public/llms-full.txt` (concatenated)
per the llms.txt spec.

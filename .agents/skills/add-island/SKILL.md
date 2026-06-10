---
name: add-island
description: Add an interactive React island in src/components/islands that reads state from nanostores and hydrates off the critical path.
---

# Add a React island

Islands are the ONLY components that ship JavaScript. Add one only when the UI
needs interactivity (forms with live validation, menus, data that updates).

## Steps

1. Create `src/components/islands/<Name>.tsx`.
2. Read shared state with `useStore` from `@nanostores/react`; never fetch
   inline. Data comes from `src/stores/query.ts` fetcher stores.
3. Handle `loading` and `error` states explicitly.
4. Hydrate in an `.astro` file with `client:visible` (preferred) or
   `client:idle`. Avoid `client:load` unless above the fold and essential.

## Example hydration

```astro
---
import PostList from "@/components/islands/PostList.tsx";
---

<PostList client:visible />
```

## Data fetching

Add a fetcher store in `src/stores/query.ts`:

```ts
export const $thing = createFetcherStore<Thing[]>(["/api/thing/"]);
```

Singletons share one cache across every island. No provider tree needed.

## Do not

- Fetch inside the component body.
- Use `client:load` by reflex.
- Duplicate variant styles; import from `src/lib/variants`.

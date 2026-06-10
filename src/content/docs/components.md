---
title: Components
description: How to build and use the component system.
order: 2
---

# Components

Primitives live in `src/components/ui` as `.astro` files. Variants are defined
with `class-variance-authority` and merged with the `cn()` helper from
`src/lib/utils.ts`.

## Adding a primitive

1. Create `src/components/ui/Thing.astro`.
2. Define variants with `cva`, or import a shared def from `src/lib/variants`.
3. Always merge the incoming `class` prop last via `cn()` so callers can override.

Only reach for a React island when the element needs interactivity.

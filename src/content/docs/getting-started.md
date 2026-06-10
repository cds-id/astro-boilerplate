---
title: Getting Started
description: Set up and run the @cds/astro-starter boilerplate.
order: 1
---

# Getting Started

Welcome to `@cds/astro-starter`. This boilerplate ships SSR with the Node
adapter, a reusable `.astro`-first component system, nanostores for island
state, and content negotiation so AI agents receive raw markdown.

## Install

```bash
bun install
bun dev
```

## Project layout

- `src/components/ui` — variant-driven primitives (zero JS)
- `src/components/islands` — React islands (the only JS shipped)
- `src/stores` — shared client state and data fetchers
- `src/content/docs` — this collection, served as HTML or markdown

## Content negotiation

Request this page as markdown:

```bash
curl -H "Accept: text/markdown" http://localhost:4321/docs/getting-started/
```

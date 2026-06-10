---
name: keep-audit-green
description: Rules and checks that keep the Lighthouse/a11y audit green. Run before claiming any work is done.
---

# Keep the audit green

This repo targets green Lighthouse scores: Performance, Accessibility, Best
Practices, SEO all >= 0.9. The audit is run by an AI agent using the
**chrome-devtools MCP** (`lighthouse_audit`), not a CLI dependency, so the repo
stays lean.

## Before you finish

```bash
bun run build    # must succeed; generates llms.txt
bun run lint     # no errors
bun run preview  # serve the build for auditing
```

Then run the Lighthouse audit via chrome-devtools MCP against the preview URL:

1. Start the build server (`bun run preview`, default http://localhost:4321).
2. Use the chrome-devtools MCP `navigate_page` to the route under test.
3. Use `lighthouse_audit` with `mode: "navigation"`. Audit at least:
   - `/` (home, prerendered)
   - `/docs/getting-started/` (SSR + negotiation)
4. Confirm every category >= 0.9. If not, fix the regression; do not lower the
   bar.

## Performance budget

- Ship zero JS for anything static. Primitives stay `.astro`.
- Hydrate islands with `client:visible` / `client:idle`, not `client:load`.
- Do not add heavy client libraries to islands without need.
- Images: provide width/height, modern formats, lazy-load below the fold.

## Accessibility budget

- Every interactive element is keyboard reachable with a visible focus ring
  (primitives include `focus-visible:ring-*`).
- Inputs have an associated `<label>` (`Input.astro` enforces `id` + `label`).
- Loading states use `aria-busy`; errors use `role="alert"`.
- Color contrast >= 4.5:1 for text. Recheck token changes in `global.css`.

## SEO / best practices

- Pages pass `title` and `description` to `BaseLayout`.
- `lang` attribute reflects the locale (handled in `BaseLayout`).
- No console errors in the browser.

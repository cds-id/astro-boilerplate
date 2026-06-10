---
name: add-ui-primitive
description: Add a reusable UI primitive to src/components/ui as a zero-JS .astro component with cva variants.
---

# Add a UI primitive

Primitives are `.astro` files. They ship zero JavaScript. Use them for anything
that does not need client interactivity (buttons, cards, badges, inputs,
layout pieces).

## Steps

1. Create `src/components/ui/<Name>.astro`.
2. Define variants with `cva`. If the variants are shared with a React island,
   put the def in `src/lib/variants/<name>.ts` and import it from both.
3. Accept a `class` prop and merge it LAST via `cn()` so callers override.
4. Spread remaining attributes onto the root element for flexibility.

## Template

```astro
---
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const thing = cva("base classes here", {
  variants: { variant: { primary: "...", muted: "..." } },
  defaultVariants: { variant: "primary" },
});

type Props = VariantProps<typeof thing> & { class?: string };
const { variant, class: className, ...rest } = Astro.props;
---

<div class={cn(thing({ variant }), className)} {...rest}>
  <slot />
</div>
```

## Do not

- Import stores or do data fetching inside a primitive.
- Write conditional class strings inline; use `cva` variants.
- Ship a `.tsx` primitive unless an island genuinely needs it.

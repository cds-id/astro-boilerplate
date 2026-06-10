import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Docs content collection. Markdown/MDX source rendered to HTML for browsers
 * and served as raw markdown to AI agents (see src/middleware.ts).
 */
const docs = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/docs" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().default(0),
  }),
});

export const collections = { docs };

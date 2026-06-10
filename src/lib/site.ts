/**
 * Global site configuration for SEO and metadata.
 * Override SITE_URL via env at build/runtime for production canonical URLs.
 */
export const SITE = {
  url: import.meta.env.SITE_URL ?? "http://localhost:4321",
  name: "@cds/astro-starter",
  /** Short brand label shown in the navbar, footer, and page titles. */
  brand: "Acme",
  /** Default social share image, relative to site root (place file in public/). */
  defaultOgImage: "/og-default.png",
  twitterHandle: "@cds",
  locales: ["en", "id"] as const,
  defaultLocale: "en" as const,
} as const;

export type Locale = (typeof SITE.locales)[number];

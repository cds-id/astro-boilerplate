import { nanoquery } from "@nanostores/query";

/**
 * Data fetching layer for islands. Fetcher stores are module singletons,
 * so every island that imports a given store shares ONE cache. This solves
 * the Astro island problem (separate React trees can't share a provider).
 *
 * Define typed fetcher stores per resource below.
 */
export const [createFetcherStore, createMutatorStore] = nanoquery({
  fetcher: async (...keys: (string | number | boolean)[]) => {
    const res = await fetch(keys.join(""));
    if (!res.ok) throw new Error(`Request failed: HTTP ${res.status}`);
    return res.json();
  },
});

export interface Post {
  id: number;
  title: string;
}

// Example resource store. Replace/extend with real API routes.
export const $posts = createFetcherStore<Post[]>(["/api/posts/"]);

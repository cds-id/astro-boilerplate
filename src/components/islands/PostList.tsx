import { useStore } from "@nanostores/react";
import { $posts } from "@/stores/query";

/**
 * Sample data island. Reads ONLY from the store (never fetches inline).
 * Hydrate with client:visible to keep JS off the critical path.
 */
export default function PostList() {
  const { data, loading, error } = useStore($posts);

  if (loading) {
    return (
      <ul className="space-y-2" aria-busy="true">
        {[0, 1, 2].map((i) => (
          <li key={i} className="h-10 animate-pulse rounded-lg bg-muted/10" />
        ))}
      </ul>
    );
  }

  if (error) {
    return (
      <p role="alert" className="text-sm text-red-600">
        Failed to load posts: {error.message}
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {data?.map((post) => (
        <li
          key={post.id}
          className="rounded-lg border border-muted/20 bg-white px-4 py-3 text-sm text-secondary"
        >
          {post.title}
        </li>
      ))}
    </ul>
  );
}

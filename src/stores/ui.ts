import { atom } from "nanostores";

/**
 * Shared client state across React islands AND .astro scripts.
 * Single source of truth: import these atoms anywhere, no provider tree.
 */
export const $mobileMenuOpen = atom(false);
export const $theme = atom<"light" | "dark">("light");

export function toggleMobileMenu() {
  $mobileMenuOpen.set(!$mobileMenuOpen.get());
}

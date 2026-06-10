import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge class names with Tailwind conflict resolution.
 * Use as the LAST step when composing classes so caller overrides win.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

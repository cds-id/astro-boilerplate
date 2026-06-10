/* eslint-disable-next-line @typescript-eslint/triple-slash-reference */
/// <reference path="../.astro/types.d.ts" />

declare namespace App {
  interface Locals {
    /** True when the client prefers `text/markdown` (set by middleware). */
    prefersMarkdown: boolean;
  }
}

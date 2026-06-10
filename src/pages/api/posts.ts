import type { APIRoute } from "astro";

export const prerender = false;

const posts = [
  { id: 1, title: "Getting started with @cds/astro-starter" },
  { id: 2, title: "How content negotiation works" },
  { id: 3, title: "Building reusable components with cva" },
];

export const GET: APIRoute = () =>
  new Response(JSON.stringify(posts), {
    headers: { "Content-Type": "application/json" },
  });

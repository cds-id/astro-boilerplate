#!/usr/bin/env node
/**
 * Generates public/llms.txt (index) and public/llms-full.txt (concatenated)
 * from the docs content collection, per the llms.txt spec (llmstxt.org).
 * Run automatically before `astro build` via the prebuild script.
 */
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

const DOCS_DIR = "src/content/docs";
const PUBLIC_DIR = "public";
const SITE = process.env.SITE_URL ?? "http://localhost:4321";

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  const data = {};
  for (const line of match[1].split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line
      .slice(idx + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    data[key] = value;
  }
  return { data, body: match[2] };
}

const files = (await readdir(DOCS_DIR)).filter((f) => /\.mdx?$/.test(f));
const entries = [];
for (const file of files) {
  const raw = await readFile(join(DOCS_DIR, file), "utf8");
  const { data, body } = parseFrontmatter(raw);
  const slug = file.replace(/\.mdx?$/, "");
  entries.push({
    slug,
    title: data.title ?? slug,
    description: data.description ?? "",
    order: Number(data.order ?? 0),
    body: body.trim(),
  });
}
entries.sort((a, b) => a.order - b.order);

const index = [
  "# @cds/astro-starter",
  "",
  "> Astro SSR boilerplate with reusable components and markdown content negotiation.",
  "",
  "## Docs",
  "",
  ...entries.map(
    (e) => `- [${e.title}](${SITE}/docs/${e.slug}/): ${e.description}`,
  ),
  "",
].join("\n");

const full = [
  "# @cds/astro-starter — full docs",
  "",
  ...entries.map((e) => `## ${e.title}\n\n${e.body}\n`),
].join("\n");

await mkdir(PUBLIC_DIR, { recursive: true });
await writeFile(join(PUBLIC_DIR, "llms.txt"), index);
await writeFile(join(PUBLIC_DIR, "llms-full.txt"), full);
console.log(`Generated llms.txt (${entries.length} docs) and llms-full.txt`);

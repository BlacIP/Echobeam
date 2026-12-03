import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import type { ComponentType } from "react";

const WORK_DIR = path.join(process.cwd(), "content", "work");

const serviceSlug = z.enum(["brand", "digital", "campaigns", "events", "merch", "gifting"]);

// Frontmatter contract for every case study. A missing or wrong field fails the build.
const frontmatter = z.object({
  title: z.string(),
  client: z.string(),
  summary: z.string(),
  services: z.array(serviceSlug).min(1),
  sector: z.string(),
  year: z.number().int(),
  cover: z.string().startsWith("/"),
  coverAlt: z.string(),
  thumbnail: z.object({ src: z.string().startsWith("/"), alt: z.string() }).optional(),
  featured: z.boolean().default(false),
  layout: z.enum(["article", "editorial"]).default("article"),
  order: z.number().default(100),
});

export type WorkMeta = z.infer<typeof frontmatter> & { slug: string };

async function readEntry(file: string) {
  const raw = await fs.readFile(path.join(WORK_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const parsed = frontmatter.safeParse(data);
  if (!parsed.success) {
    throw new Error(`Invalid frontmatter in content/work/${file}:\n${parsed.error.message}`);
  }
  return { meta: { ...parsed.data, slug: file.replace(/\.mdx$/, "") } as WorkMeta, content };
}

export async function getAllWork(): Promise<WorkMeta[]> {
  const files = (await fs.readdir(WORK_DIR)).filter((f) => f.endsWith(".mdx"));
  const entries = await Promise.all(files.map(readEntry));
  return entries.map((e) => e.meta).sort((a, b) => a.order - b.order || b.year - a.year);
}

export async function getWork(slug: string) {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    const { meta, content } = await readEntry(`${slug}.mdx`);
    const { default: Content } = await evaluate(content, { ...runtime, baseUrl: import.meta.url });
    return { meta, Content: Content as ComponentType<{ components?: Record<string, unknown> }> };
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw err;
  }
}

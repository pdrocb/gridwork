import { defineCollection } from "astro:content";
import { z } from "astro:schema";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    status: z.enum(["live", "beta", "archived", "draft"]),
    year: z.number(),
    role: z.string(),
    industry: z.string(),
    meta: z.string().optional(),
    stack: z.array(z.string()).optional(),
    summary: z.string(),
    url: z.string().optional(),
    order: z.number().default(99),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/notes" }),
  schema: z.object({
    title: z.string(),
    tag: z.enum(["leadership", "ai", "metrics", "case", "craft", "career"]),
    subtype: z.string().optional(),
    status: z.enum(["live", "draft"]).default("live"),
    date: z.coerce.date(),
  }),
});

export const collections = { projects, notes };

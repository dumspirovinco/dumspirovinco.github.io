import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// ── Blog ── src/content/blog/<slug>.md(x)
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

// ── Life / memories ── src/content/life/<slug>/index.mdx (+ photos in the same folder)
const life = defineCollection({
  loader: glob({ pattern: '**/index.{md,mdx}', base: './src/content/life' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      chapter: z.enum(['school', 'college', 'work', 'travel', 'family', 'misc']),
      order: z.number().default(100), // lower = earlier within its chapter (no dates are shown)
      place: z.string().optional(),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string().default(''),
      gallery: z
        .array(z.object({ src: image(), caption: z.string().default('') }))
        .default([]),
      featured: z.boolean().default(false), // featured memories get the big card in their chapter
      draft: z.boolean().default(false),
    }),
});

// ── Projects ── src/content/projects/<slug>.md(x)
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    kind: z.enum(['product', 'work', 'academic']),
    role: z.string(),
    period: z.string(),
    order: z.number().default(100),
    stack: z.array(z.string()),
    // Public URL of the hosted app. Adds a "Live" badge, an "Open live app" button
    // and an entry in the "Try it live" section on the home and projects pages.
    live: z.url().optional(),
    liveNote: z.string().optional(), // e.g. "Sign in with any email to try it"
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    roles: z.array(z.enum(['sde', 'ai', 'fullstack', 'backend', 'fintech', 'security'])).default([]),
  }),
});

export const collections = { blog, life, projects };

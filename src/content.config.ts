import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const source = z.object({ label: z.string(), url: z.string().url().optional() });

const events = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.number(),
    type: z.enum(['hackathon', 'event', 'community']).default('event'),
    dateLabel: z.string().optional(),
    role: z.string().optional(),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    sources: z.array(source).default([]),
    tags: z.array(z.string()).default([]),
    stats: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date().optional(),
    author: z.string().default('Nandan Varma'),
    tags: z.array(z.string()).default([]),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    sources: z.array(source).default([]),
  }),
});

const timeline = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/timeline' }),
  schema: z.object({
    year: z.number(),
    title: z.string(),
    summary: z.string(),
    kind: z.enum(['leadership', 'milestone', 'event', 'hackathon', 'community']).default('milestone'),
    dateLabel: z.string().optional(),
    sources: z.array(source).default([]),
    order: z.number().default(0),
    highlight: z.boolean().default(false),
  }),
});

const campus = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/campus' }),
  schema: z.object({
    year: z.number(),
    dateLabel: z.string(),
    title: z.string(),
    summary: z.string(),
    sourceUrl: z.string().url(),
    sourceLabel: z.string().default('Source'),
    order: z.number().default(0),
  }),
});

export const collections = { events, posts, timeline, campus };

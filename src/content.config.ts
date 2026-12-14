import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    h1: z.string().optional(),
    description: z.string().optional(),
    date: z.coerce.date(),
    author: z.string().optional(),
    hidden: z.boolean().default(false),
  }),
});

const ayuda = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ayuda' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { blog, ayuda };

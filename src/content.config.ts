import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articleSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.coerce.date(),
  category: z.string().min(1),
  tags: z.array(z.string()).default([]),
  minutes: z.number().int().positive(),
  demo: z.boolean().default(false),
});

const noteSchema = z.object({
  date: z.coerce.date().optional(),
  demo: z.boolean().default(false),
});

export const collections = {
  zhArticles: defineCollection({
    loader: glob({ base: './src/content/articles/zh', pattern: '**/*.{md,mdx}' }),
    schema: articleSchema,
  }),
  enArticles: defineCollection({
    loader: glob({ base: './src/content/articles/en', pattern: '**/*.{md,mdx}' }),
    schema: articleSchema,
  }),
  zhNotes: defineCollection({
    loader: glob({ base: './src/content/notes/zh', pattern: '**/*.md' }),
    schema: noteSchema,
  }),
  enNotes: defineCollection({
    loader: glob({ base: './src/content/notes/en', pattern: '**/*.md' }),
    schema: noteSchema,
  }),
};

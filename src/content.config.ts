import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({
    pattern: '**/index.md',
    base: './src/content/posts',
    // "2021-10-23-Blueprint-TryHackMe/index.md" se publica en /posts/Blueprint-TryHackMe/
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, ''),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tema: z.enum(['ciberseguridad', 'personal', 'otros']),
    resumen: z.string(),
    tags: z.array(z.string()).default([]),
    borrador: z.boolean().default(false),
  }),
});

export const collections = { posts };

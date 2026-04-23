import { defineCollection, z } from 'astro:content';

const notes = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'date must be YYYY-MM-DD'),
    linkedin_url: z.string().url(),
    cover_image: z.string().optional(),
    tags: z.array(z.string()).optional().default([]),
  }),
});

export const collections = { notes };

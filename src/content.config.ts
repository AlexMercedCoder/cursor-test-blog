import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Navigate Editorial'),
    image: z.string().optional(),
    tags: z.array(z.string()).default([]),
    accent: z
      .enum(['amethyst', 'emerald', 'lavender', 'skybound', 'sunset', 'golden'])
      .optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };

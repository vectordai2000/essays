import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const essays = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/essays' }),
  schema: z.object({
    title: z.string().trim().min(1, '标题不能为空'),
    description: z.string().trim().min(1, '摘要不能为空').max(220, '摘要建议控制在 220 字以内'),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string().trim().min(1)).default([]),
    quote: z.string().trim().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/pages' }),
  schema: z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().optional(),
  }),
});

export const collections = { essays, pages };

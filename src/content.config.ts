import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryIds } from './data/blog';

// Blog posts live in src/content/blog/*.md. The file name is the URL: gstr-1.md -> /blog/gstr-1/
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    // Shown in search results: keep it under ~160 characters.
    description: z.string().max(170),
    pubDate: z.coerce.date(),
    // Set when the facts in a post are re-checked or changed.
    updatedDate: z.coerce.date().optional(),
    category: z.enum(categoryIds),
    // Lower numbers come first in "Start here" on the blog index.
    startHere: z.number().optional(),
    // The call to action at the end of the post: tie it to the app feature the post is about.
    cta: z.object({
      title: z.string(),
      text: z.string(),
    }),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };

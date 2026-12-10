import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  // The file name carries date and slug: 2026-12-10-mein-artikel.md -> /2026/mein-artikel
  loader: glob({
    base: './src/content/posts',
    pattern: '[0-9]*.md',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string().min(1),
    /** Required for new posts, see lib/posts.ts. A few posts from 2008 have none. */
    abstract: z.string().default(''),
    categories: z.string().default('Allgemein').transform((s) => s.split(',').map((c) => c.trim())),
    /** Name of a .jpg in src/assets/img, without extension. */
    background: z.string().optional(),
    /** Old WordPress URL that should redirect here. */
    redirect_from: z.string().optional(),
    /** Only needed if the URL differs from the file name. */
    slug: z.string().optional(),
  }).strict(),
});

export const collections = { posts };

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['Smallest Test', 'MBA → Startup', 'Three Ecosystems', 'MBA life', 'News', 'Notes']),
    tags: z.array(z.string()).default([]),
    dek: z.string().optional(),          // 2–3 line summary shown on cards
    cover: z.string().optional(),        // e.g. /images/dropby.jpg
    tile: z.string().default('#ff5a36'), // card colour when there is no cover photo
    tileText: z.string().optional(),     // word shown on the colour tile
    stats: z.array(z.object({ n: z.string(), label: z.string() })).default([]),
    external: z.string().url().optional(), // link out instead of a page (old Korean posts)
    koreanTitle: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };

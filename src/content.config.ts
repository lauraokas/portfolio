// Defines what a "project" looks like. If a project file is missing a
// required field or has a typo, the build stops and tells you which one.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),             // one or two sentences, shown on cards
      year: z.number(),
      kind: z.string().optional(),     // e.g. "School project, team of three"
      role: z.string().optional(),     // your role, if you want it shown
      lead: z.string().optional(),     // a leadership role shown in the meta line, e.g. "Team lead"
      tags: z.array(z.string()).default([]),
      cover: image().optional(),       // e.g. ./cover.jpg in the project folder
      coverAlt: z.string().optional(), // describe the image for screen readers
      featured: z.boolean().default(false), // show on the landing page?
      order: z.number().default(100),  // lower number = shown first
      draft: z.boolean().default(false),    // true = hidden from the site
    }),
});

export const collections = { work };

// What a "member" is. Every file in src/content/members/ must follow this shape.
// Pages CMS will later read this same shape and turn it into a form.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const members = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/members' }),
  schema: z.object({
    name: z.string(), // shown big on the roster
    discipline: z.string(), // e.g. "Character Art"
    role: z.string(), // one short line under the name
    order: z.number(), // position on the roster (1 = first)
    hidden: z.boolean().default(false), // true = page exists in files but isn't shown
    status: z.enum(['open', 'closed']), // open = available for projects, closed = fully booked
    summary: z.string(), // 1–2 sentences for the roster and the page top
    tone: z.string().default('#3a3128'), // stand-in art colour, used while a member has no art yet
    // Artwork order + descriptions. Images live in src/assets/<this file's name>/.
    // First = cover on the landing page. See src/lib/art.ts.
    art: z.array(z.object({ file: z.string(), alt: z.string() })).default([]),
    tools: z.array(z.string()).default([]),
    prices: z
      .array(
        z.object({
          name: z.string(),
          price: z.string().optional(), // e.g. "from 120 USD"; leave out = "Quote on request"
          detail: z.string(),
        }),
      )
      .default([]),
    follow: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  }),
});

export const collections = { members };

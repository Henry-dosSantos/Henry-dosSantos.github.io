import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    // Short name for navigation and the page title.
    shortTitle: z.string(),
    // One or two sentences. Shown on the home page and under the page title.
    summary: z.string(),
    // Status category. "complete" = finished, "active" = ongoing with results,
    // "progress" = in progress with results pending, "dev" = software in development.
    status: z.enum(['active', 'progress', 'dev', 'complete']),
    // Status text, e.g. "Ongoing" or "In progress, due Jan 4, 2027".
    statusLabel: z.string(),
    // Lower numbers appear first.
    order: z.number(),
    // Alt text for the home page cover image (src/assets/projects/<id>/cover.*). Empty if unset.
    coverAlt: z.string().optional(),
    // Image beside the title on the project page, as "<project-id>/<name>". Defaults to the cover.
    headerImage: z.string().optional(),
    headerAlt: z.string().optional(),
    // One line under the title on the home page: the result or the hard number.
    result: z.string().optional(),
    // The flagship entry spans the full width on the home page. Use for one project.
    flagship: z.boolean().default(false),
    context: z.string(),
    period: z.string(),
    role: z.string().optional(),
    tools: z.array(z.string()).default([]),
    // Optional results table. Only measured or directly stated values.
    metrics: z
      .array(
        z.object({
          value: z.string(),
          unit: z.string().optional(),
          label: z.string(),
        }),
      )
      .default([]),
    // Repository name under the account in site.config.mjs, or a full URL.
    repo: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };

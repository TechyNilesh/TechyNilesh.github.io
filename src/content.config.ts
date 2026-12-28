import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Dates can be 2026, 2026-11 or 2026-11-02, with or without quotes.
const date = z.preprocess(
  (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : typeof v === 'number' ? String(v) : v),
  z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, 'Use 2026, 2026-11 or 2026-11-02'),
);
const links = z.record(z.string(), z.url()).default({});
const words = z.array(z.string()).default([]);

export const collections = {
  // Optional full page for a paper. The folder name must match the paper's file name.
  projectPages: defineCollection({
    loader: glob({ pattern: '*/index.md', base: './src/content/project-pages' }),
    schema: ({ image }) => z.object({
      tldr: z.string(),
      authors: z.array(z.object({ name: z.string(), at: z.array(z.number()).default([]), url: z.url().optional() })),
      affiliations: words,
      conference: z.string().optional(),
      links,
      soon: words,
      hero: image().optional(),
      logos: z.array(z.object({ name: z.string(), src: z.string(), url: z.url(), tall: z.boolean().default(false) }).strict()).default([]),
      heroAlt: z.string().optional(),
      heroCaption: z.string().optional(),
      videoTitle: z.string().optional(),
      videoCaption: z.string().optional(),
      bibtex: z.string().optional(),
    }).strict(),
  }),
  publications: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/publications' }),
    schema: z.object({
      title: z.string(),
      authors: z.array(z.string()).min(1),
      venue: z.string(),
      badge: z.string(),
      type: z.enum(['conference', 'journal', 'preprint', 'workshop', 'book', 'book-chapter', 'patent', 'thesis']),
      date,
      selected: z.boolean().default(false),
      links,
      keywords: words,
    }).strict(),
  }),
  media: defineCollection({
    loader: glob({ pattern: '*/index.md', base: './src/content/media' }),
    schema: z.object({
      title: z.string(),
      date,
      type: z.enum(['presentation', 'poster', 'news']),
      source: z.string().optional(),
      links,
      tags: words,
    }).strict(),
  }),
  projects: defineCollection({
    loader: glob({ pattern: '*/index.md', base: './src/content/projects' }),
    schema: z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      type: z.enum(['opensource', 'product']),
      order: z.number().default(99),
      links,
      tags: words,
    }).strict(),
  }),
};

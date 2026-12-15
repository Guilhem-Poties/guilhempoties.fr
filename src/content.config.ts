import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const disciplines = {
  code: { label: { fr: 'Code', en: 'Code' }, icon: 'page-web' },
  cinema: { label: { fr: 'Cinéma', en: 'Film' }, icon: 'camera' },
  video: { label: { fr: 'Vidéo', en: 'Video' }, icon: 'camera' },
  graphisme: { label: { fr: 'Graphisme', en: 'Graphic design' }, icon: 'tablette-graphique' },
  musique: { label: { fr: 'Musique', en: 'Music' }, icon: 'note' },
  scene: { label: { fr: 'Scène', en: 'Stage' }, icon: 'masques' },
  ecriture: { label: { fr: 'Écriture', en: 'Writing' }, icon: 'plume' },
} as const;

export type Discipline = keyof typeof disciplines;
const disciplineKeys = Object.keys(disciplines) as [Discipline, ...Discipline[]];

const projets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Date used for sorting & display (the year is shown). */
      date: z.coerce.date(),
      /** Optional free-form period shown instead of the year, e.g. "2021 — 2023". */
      period: z.string().optional(),
      /** First entry is the primary discipline. */
      disciplines: z.array(z.enum(disciplineKeys)).min(1),
      /** One or two sentences, shown on cards and as meta description. */
      summary: z.string(),
      role: z.string().optional(),
      context: z.string().optional(),
      tools: z.array(z.string()).default([]),
      /** Lower number = shown first in the home-page selection. */
      featured: z.number().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      videos: z
        .array(z.object({ id: z.string(), title: z.string().optional(), note: z.string().optional() }))
        .default([]),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      /** "contain" for posters / icons that must not be cropped. */
      galleryFit: z.enum(['cover', 'contain']).default('cover'),
      links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
    }),
});

/**
 * English translations, one file per project with the same file name as in src/content/projets/.
 * Only the text is translated; dates, disciplines, images, videos and links come from the French file.
 * Lists are matched to the French ones: `videos` by id, `gallery` (image descriptions) and `links`
 * (button labels) by position.
 */
const projetsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets-en' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    role: z.string().optional(),
    context: z.string().optional(),
    coverAlt: z.string().optional(),
    videos: z.array(z.object({ id: z.string(), title: z.string().optional(), note: z.string().optional() })).default([]),
    gallery: z.array(z.string()).default([]),
    links: z.array(z.string()).default([]),
  }),
});

export const collections = { projets, projetsEn };

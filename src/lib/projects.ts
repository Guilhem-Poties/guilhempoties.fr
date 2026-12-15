import { getCollection, type CollectionEntry } from 'astro:content';
import { disciplines, type Discipline } from '../content.config';
import type { Lang } from '../i18n';

type FrEntry = CollectionEntry<'projets'>;
type EnEntry = CollectionEntry<'projetsEn'>;

/** A project in one language: `data` holds the translated text, `entry` is what to render as its body. */
export type Project = {
  id: string;
  data: FrEntry['data'];
  entry: FrEntry | EnEntry;
};
export { disciplines, type Discipline };

/** Lays the English text over the French project. Throws if a list no longer matches the French one. */
function translate(fr: FrEntry, en: EnEntry): Project {
  const t = en.data;
  const where = `src/content/projets-en/${fr.id}.md`;
  if (t.gallery.length && t.gallery.length !== fr.data.gallery.length)
    throw new Error(`${where}: gallery has ${t.gallery.length} descriptions, the French file has ${fr.data.gallery.length} images.`);
  if (t.links.length && t.links.length !== fr.data.links.length)
    throw new Error(`${where}: links has ${t.links.length} labels, the French file has ${fr.data.links.length} links.`);
  for (const v of t.videos)
    if (!fr.data.videos.some((f) => f.id === v.id)) throw new Error(`${where}: video ${v.id} is not in the French file.`);

  return {
    id: fr.id,
    entry: en,
    data: {
      ...fr.data,
      title: t.title,
      summary: t.summary,
      role: t.role ?? fr.data.role,
      context: t.context ?? fr.data.context,
      coverAlt: t.coverAlt ?? fr.data.coverAlt,
      videos: fr.data.videos.map((v) => {
        const tv = t.videos.find((x) => x.id === v.id);
        return { ...v, title: tv?.title ?? v.title, note: tv?.note ?? v.note };
      }),
      gallery: fr.data.gallery.map((g, i) => ({ ...g, alt: t.gallery[i] ?? g.alt })),
      links: fr.data.links.map((l, i) => ({ ...l, label: t.links[i] ?? l.label })),
    },
  };
}

const warned = new Set<string>();

/** All projects in `lang`, most recent first. A project not yet translated is shown in French. */
export async function getProjects(lang: Lang = 'fr'): Promise<Project[]> {
  const fr = await getCollection('projets');
  const en = lang === 'en' ? await getCollection('projetsEn') : [];
  return fr
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map((p) => {
      if (lang === 'fr') return { id: p.id, data: p.data, entry: p };
      const t = en.find((e) => e.id === p.id);
      if (t) return translate(p, t);
      if (!warned.has(p.id)) {
        warned.add(p.id);
        console.warn(`[i18n] No English translation for "${p.id}" (src/content/projets-en/${p.id}.md): showing French.`);
      }
      return { id: p.id, data: p.data, entry: p };
    });
}

export async function getFeatured(lang: Lang = 'fr'): Promise<Project[]> {
  const all = await getProjects(lang);
  return all
    .filter((p) => p.data.featured !== undefined)
    .sort((a, b) => (a.data.featured ?? 0) - (b.data.featured ?? 0));
}

/** Static paths for the project pages in `lang`, each with its neighbours for the pager. */
export async function projectPaths(lang: Lang) {
  const projects = await getProjects(lang);
  return projects.map((project, i) => ({
    params: { id: project.id },
    props: { lang, project, newer: projects[i - 1] ?? null, older: projects[i + 1] ?? null },
  }));
}

export const yearLabel = (p: Project) => p.data.period ?? String(p.data.date.getFullYear());

export const disciplineLabel = (d: Discipline, lang: Lang = 'fr') => disciplines[d].label[lang];

/** Poster frame for a YouTube video (hqdefault always exists, 480×360). */
export const ytThumb = (id: string, quality: 'hqdefault' | 'maxresdefault' = 'hqdefault') =>
  `https://i.ytimg.com/vi/${id}/${quality}.jpg`;

/** Count of projects per discipline (a project counts in every discipline it lists). */
export function countByDiscipline(projects: Project[]) {
  const counts = Object.fromEntries(Object.keys(disciplines).map((k) => [k, 0])) as Record<Discipline, number>;
  for (const p of projects) for (const d of p.data.disciplines) counts[d]++;
  return counts;
}

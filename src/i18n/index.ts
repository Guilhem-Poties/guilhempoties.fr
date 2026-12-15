// Languages and URLs. French lives at the site root, English under /en/ with English path names.

export const langs = ['fr', 'en'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'fr';

export const locales: Record<Lang, string> = { fr: 'fr_FR', en: 'en_US' };

/** French path prefix ↔ English path prefix. Anything else under /en/ keeps its French name. */
const sections: [fr: string, en: string][] = [
  ['/projets/', '/en/projects/'],
  ['/cv/', '/en/cv/'],
  ['/mentions-legales/', '/en/legal/'],
];

export function getLang(url: URL): Lang {
  return url.pathname === '/en' || url.pathname.startsWith('/en/') ? 'en' : 'fr';
}

/** Adds a trailing slash to the path part (before ? or #), so `/cv` and `/cv/` match alike. */
function withSlash(href: string): string {
  const i = href.search(/[?#]/);
  const path = i === -1 ? href : href.slice(0, i);
  const rest = i === -1 ? '' : href.slice(i);
  return (path.endsWith('/') ? path : `${path}/`) + rest;
}

/**
 * Turns a site path written in French (`/projets/x/?d=code`, `/#contact`) into its address in `lang`.
 * Files (`/files/…`) and external links are returned unchanged.
 */
export function localizePath(href: string, lang: Lang): string {
  if (lang === 'fr' || !href.startsWith('/') || href.startsWith('/files/')) return href;
  if (href === '/' || href.startsWith('/#') || href.startsWith('/?')) return `/en${href}`;
  const h = withSlash(href);
  for (const [fr, en] of sections) if (h.startsWith(fr)) return en + h.slice(fr.length);
  return `/en${h}`;
}

/** The French address of an English path. */
function toFrench(href: string): string {
  const h = withSlash(href);
  for (const [fr, en] of sections) if (h.startsWith(en)) return fr + h.slice(en.length);
  return h.startsWith('/en/') ? h.slice(3) : h;
}

/** The same page in the other language. */
export function alternatePath(pathname: string, to: Lang): string {
  return to === 'en' ? localizePath(toFrench(pathname), 'en') : toFrench(pathname);
}

export { ui, type UiKey } from './ui';
import { ui, type UiKey } from './ui';

/** Translator for one language: `t('nav.projects')`. */
export const useTranslations = (lang: Lang) => (key: UiKey) => ui[lang][key];

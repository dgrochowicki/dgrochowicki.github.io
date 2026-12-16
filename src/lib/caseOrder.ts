import { cases } from '../data/cases';
import { studies } from '../data/studies';
import type { Lang } from './i18n';

/**
 * Kolejność case study. Duże projekty idą w pętli: Lyro → Coresender → Child Reward → Aurora Now → Sendria → Lyro.
 * Mniejsze case'y Tidio idą po kolei, a po ostatnim przechodzimy do Coresendera.
 */
const main = ['lyro', 'coresender', 'child-reward', 'aurora-now', 'sendria'];
const tidio = cases.map((c) => c.slug);
export const caseOrder = [...main, ...tidio];

export function nextCase(slug: string, lang: Lang): { slug: string; title: string; name: string } {
  let nextSlug: string;
  if (main.includes(slug)) nextSlug = main[(main.indexOf(slug) + 1) % main.length];
  else {
    const i = tidio.indexOf(slug);
    nextSlug = i >= 0 && i < tidio.length - 1 ? tidio[i + 1] : 'coresender';
  }
  const study = studies.find((s) => s.slug === nextSlug);
  if (study) return { slug: nextSlug, title: study.content[lang].title, name: study.name };
  const c = cases.find((x) => x.slug === nextSlug)!;
  // Krótka nazwa case'u Tidio: część tytułu przed dwukropkiem (np. „Audiences”)
  return { slug: nextSlug, title: c.content[lang].title, name: c.content[lang].title.split(':')[0] };
}

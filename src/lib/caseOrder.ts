import { cases } from '../data/cases';
import { studies } from '../data/studies';
import type { Lang } from './i18n';

/**
 * Kolejność wszystkich case study (jak na stronie głównej): Tidio, Coresender, Child Reward, potem od początku.
 * „Następny case study” na dole każdego case'u prowadzi do kolejnego z tej listy.
 */
export const caseOrder = [...cases.map((c) => c.slug), 'coresender', 'child-reward'];

export function nextCase(slug: string, lang: Lang): { slug: string; title: string; name: string } {
  const i = caseOrder.indexOf(slug);
  const nextSlug = caseOrder[(i + 1) % caseOrder.length];
  const study = studies.find((s) => s.slug === nextSlug);
  if (study) return { slug: nextSlug, title: study.content[lang].title, name: study.name };
  const c = cases.find((x) => x.slug === nextSlug)!;
  return { slug: nextSlug, title: c.content[lang].title, name: c.content[lang].title };
}

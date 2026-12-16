import type { L10n } from '../lib/i18n';
import { yearOf, genreOf } from './games';

/**
 * Strona główna (redesign, wg Figmy „Ideas” → Main).
 * Obrazy w src/img/home/ są tymczasowe (eksport z Figmy), docelowe podmieni Dominik.
 * EN to szkic do akceptacji.
 */

export const hero: L10n<{ eyebrow: string; title: string[]; lead: string; primary: string; secondary: string; portrait: string }> = {
  pl: {
    eyebrow: 'Product Designer · UX/UI',
    title: ['Porządkuję złożoność.', 'Dopieszczam detal.'],
    lead: 'Łączę potrzeby użytkowników z tym, co da się realnie zbudować, od pierwszego researchu po gotowy interfejs.',
    primary: 'Moje projekty',
    secondary: 'LinkedIn',
    portrait: 'Portret Dominika Grochowickiego',
  },
  en: {
    eyebrow: 'Product Designer · UX/UI',
    title: ['I untangle complexity.', 'I polish the details.'],
    lead: 'I connect what users need with what can realistically be built, from early research to the shipped interface.',
    primary: 'My work',
    secondary: 'LinkedIn',
    portrait: 'Portrait of Dominik Grochowicki',
  },
};

export type Fact = { title: string; text: string };

export const stats: L10n<Fact[]> = {
  pl: [
    { title: 'Wieloletnie doświadczenie', text: 'UX/UI, produkty a także branding, websites, gry, grafika użytkowa' },
    { title: '3+ lat projektowania rozwiązań AI', text: 'Tidio: Lyro AI Agent, Copilot, AI Panel Agent, Design system' },
    { title: '8+ lat w design team', text: 'samodzielnie i w zespołach produktowych oraz designerskich' },
    { title: 'mgr inż. informatyki', text: 'rozumiem, jak działa to, co projektuję, i rozmawiam z developerami ich językiem' },
  ],
  en: [
    { title: 'Many years of experience', text: 'UX/UI, products, and also branding, websites, games, graphic design' },
    { title: '3+ years designing AI products', text: 'Tidio: Lyro AI Agent, Copilot, AI Panel Agent, design system' },
    { title: '8+ years in design teams', text: 'on my own and in product and design teams' },
    { title: 'MSc Eng. in Computer Science', text: "I understand how what I design works, and I speak developers' language" },
  ],
};

export const sections: L10n<{
  featured: { title: string; text: string; all: string };
  tidioMore: string;
  more: { title: string; text: string; all: string };
  archive: { eyebrow: string; title: string; text: string; scale: string; all: string };
  principles: { title: string; text: string };
  contact: { eyebrow: string };
}> = {
  pl: {
    featured: { title: 'Wybrane projekty', text: 'Trzy wybrane produkty, przy których odpowiadałem za całość: od struktury po interfejs.', all: 'Całe portfolio →' },
    tidioMore: 'Więcej przykładów dla Tidio',
    more: { title: 'Więcej projektów', text: 'Fintech, SaaS, projekty własne', all: 'Całe portfolio →' },
    archive: {
      eyebrow: 'Archiwum · 2001–2009',
      title: 'Zaczynałem od pikseli.',
      text: 'Przez 8 lat robiłem sprite’y, grafiki i animacje do 18 gier w Javie na telefony z klawiaturą, zanim pojawiły się smartfony. Ekrany miały od 128 do 240 pikseli szerokości, a cała gra musiała się zmieścić w pliku liczonym w kilobajtach. Każdy piksel był decyzją projektową.',
      scale: 'Wszystkie grafiki są powiększone. Oryginalne ekrany miały od 128 × 128 do 240 × 320 pikseli.',
      all: 'Wszystkie gry →',
    },
    principles: { title: 'Czego możesz się spodziewać', text: 'Zasady, które wyniosłem z projektowania złożonych produktów.' },
    contact: { eyebrow: 'Kontakt' },
  },
  en: {
    featured: { title: 'Selected work', text: 'Three products where I owned the whole thing: from structure to interface.', all: 'Full portfolio →' },
    tidioMore: 'More from Tidio',
    more: { title: 'More projects', text: 'Fintech, SaaS, side projects', all: 'Full portfolio →' },
    archive: {
      eyebrow: 'Archive · 2001–2009',
      title: 'I started with pixels.',
      text: 'For 8 years I made sprites, graphics and animations for 18 Java games on keypad phones, before smartphones arrived. Screens were 128 to 240 pixels wide, and the whole game had to fit in a file measured in kilobytes. Every pixel was a design decision.',
      scale: 'All graphics are enlarged. The original screens ranged from 128 × 128 to 240 × 320 pixels.',
      all: 'All games →',
    },
    principles: { title: 'What to expect', text: 'Principles I took from designing complex products.' },
    contact: { eyebrow: 'Contact' },
  },
};

/** Duże karty „Wybrane projekty”. href: ścieżka bez prefiksu języka. image: klucz w src/img. frame: ui = zrzut z marginesem na gradiencie, cover = grafika na cały kadr */
export type Featured = { key: string; href: string; image: string; frame: 'ui' | 'cover'; content: L10n<{ meta: string; title: string; tags?: string }> };

export const featured: Featured[] = [
  {
    key: 'lyro',
    href: 'portfolio/lyro',
    image: 'audiences/configure',
    frame: 'ui',
    content: {
      pl: { meta: 'Tidio · Lyro AI Agent · 2023–2026', title: 'Lyro: agent AI od pierwszej wersji do pełnoprawnego członka zespołu supportu' },
      en: { meta: 'Tidio · Lyro AI Agent · 2023–2026', title: 'Lyro: an AI agent from its first version to a full member of the support team' },
    },
  },
  {
    key: 'coresender',
    href: 'portfolio/coresender',
    image: 'home/coresender',
    frame: 'cover',
    content: {
      pl: { meta: 'Omnicorp · 2019–2021 · SaaS B2B', title: 'Coresender: platforma do wysyłki i monitorowania maili transakcyjnych i marketingowych', tags: 'Panel produktu, Design system, Landing page' },
      en: { meta: 'Omnicorp · 2019–2021 · SaaS B2B', title: 'Coresender: a platform for sending and monitoring transactional and marketing email', tags: 'Product dashboard, Design system, Landing page' },
    },
  },
  {
    key: 'child-reward',
    href: 'portfolio/child-reward',
    image: 'home/child-reward',
    frame: 'cover',
    content: {
      pl: { meta: 'Smyk · 2020', title: 'Child Reward: aplikacja mobilna do obowiązków, rutyn i nagród dla dzieci', tags: 'iOS, Android · 100K+ pobrań · 4,5 w Google Play · 4,7 w App Store' },
      en: { meta: 'Smyk · 2020', title: 'Child Reward: a mobile app for chores, routines and rewards for kids', tags: 'iOS, Android · 100K+ downloads · 4.5 on Google Play · 4.7 on the App Store' },
    },
  },
];

/** Rząd „Więcej przykładów dla Tidio”. slug = case z cases.ts (bez slug: karta bez linku, case jeszcze nie istnieje) */
export const tidioCases: { slug?: string; image: string; title: L10n }[] = [
  { slug: 'lyro-knowledge', image: 'knowledge/after', title: { pl: 'Knowledge', en: 'Knowledge' } },
  { image: 'home/behavior', title: { pl: 'Behavior, Procedures', en: 'Behavior, Procedures' } },
  { slug: 'lyro-onboarding', image: 'onboarding/setup', title: { pl: 'Onboarding', en: 'Onboarding' } },
  { slug: 'lyro-agent-profile', image: 'agent-profile/profile', title: { pl: 'Profile', en: 'Profile' } },
  { slug: 'lyro-audiences', image: 'audiences/configure', title: { pl: 'Audiences', en: 'Audiences' } },
];

/** Karty z podpisem na gradiencie. wide = szeroka (2/3) */
export type TileItem = { href?: string; /** Link do archiwum gier; wartość = slug gry (otwiera jej panel), pusty tekst = samo archiwum */ archive?: string; image: string; wide?: boolean; pixelated?: boolean; content: L10n<{ meta: string; title: string; /** Rok pod tytułem (karty gier) */ year?: string }> };

export const moreProjects: TileItem[] = [
  { href: 'portfolio/aurora-now', image: 'home/aurora', wide: true, content: { pl: { meta: 'Projekt własny, 2026', title: 'Aurora Now' }, en: { meta: 'Side project, 2026', title: 'Aurora Now' } } },
  { href: 'portfolio/cryptowallet', image: 'home/cryptowallet', content: { pl: { meta: 'Lemon Demon, 2019', title: 'CryptoWallet' }, en: { meta: 'Lemon Demon, 2019', title: 'CryptoWallet' } } },
];

export const archiveFacts: L10n<Fact[]> = {
  pl: [
    { title: '18 tytułów', text: "przez 8 lat (2001–2009) tworzyłem sprite'y, grafiki i animacje do 18 gier" },
    { title: '2 studia', text: 'gry robiliśmy w małych zespołach: grafik, game designer, programista' },
    { title: 'J2ME, telefony komórkowe', text: 'ekrany od 128×128 do maks. 240×320 px' },
  ],
  en: [
    { title: '18 titles', text: 'over 8 years (2001–2009) I made sprites, graphics and animations for 18 games' },
    { title: '2 studios', text: 'we made games in small teams: artist, game designer, programmer' },
    { title: 'J2ME, mobile phones', text: 'screens from 128×128 up to 240×320 px' },
  ],
};

export const archiveGames: TileItem[] = [
  { archive: 'mr-schizoo-2', image: 'home/games/mr-schizoo', pixelated: true, content: { pl: { meta: genreOf('mr-schizoo-2', 'pl'), title: 'Mr Schizoo 2', year: yearOf('mr-schizoo-2') }, en: { meta: genreOf('mr-schizoo-2', 'en'), title: 'Mr Schizoo 2', year: yearOf('mr-schizoo-2') } } },
  { archive: 'viki-vans', image: 'home/games/viki-vans', wide: true, pixelated: true, content: { pl: { meta: genreOf('viki-vans', 'pl'), title: 'Viki Vans', year: yearOf('viki-vans') }, en: { meta: genreOf('viki-vans', 'en'), title: 'Viki Vans', year: yearOf('viki-vans') } } },
];

import type { L10n } from '../lib/i18n';

/**
 * Archiwum gier na telefony (J2ME), strona /archiwum/ i /en/archive/.
 * Obrazy: src/img/games/<slug>/01.png, 02.png… w oryginalnej rozdzielczości (pokazywane bez wygładzania).
 * screens = liczba plików; mosaic = które z nich (numery od 1) trafiają do mozaiki, reszta tylko w panelu gry.
 * Pola studio, year, genre i text są opcjonalne: puste się nie pokazują. Opis (text) można dopisać później.
 */
export type Game = {
  slug: string;
  title: string;
  studio?: string;
  year?: string;
  genre?: L10n;
  text?: L10n;
  screens: number;
  mosaic: number[];
};

const g = (pl: string, en: string): L10n => ({ pl, en });
const racing = g('Wyścigi', 'Racing');
const platform = g('Platformówka', 'Platformer');
const sport = g('Sport', 'Sports');

export const games: Game[] = [
  { slug: '4x4-extreme-rally', title: '4x4 Extreme Rally', studio: 'Gameleons', year: '2006', genre: racing, screens: 3, mosaic: [1, 2, 3] },
  { slug: 'mr-schizoo-2', title: 'Mr Schizoo 2', studio: 'Gameleons', year: '2006', genre: platform, screens: 5, mosaic: [1, 2, 3] },
  { slug: 'piracka-szulerka', title: 'Piracka szulerka', genre: g('Gra w kości', 'Dice game'), screens: 3, mosaic: [1, 2, 3] },
  { slug: 'world-volleyball', title: 'World Volleyball', studio: 'Gameleons', genre: sport, screens: 3, mosaic: [1, 2] },
  { slug: 'raptor', title: 'Raptor: Heavy Squad', genre: g('Strzelanka', 'Shooter'), screens: 3, mosaic: [1, 2, 3] },
  { slug: '4x4-extreme-rally-3d', title: '4x4 Extreme Rally 3D', studio: 'Gameleons', genre: racing, screens: 4, mosaic: [1, 2, 3] },
  { slug: 'rabbit', title: 'Rabbit: Terror of the Wood', genre: g('Zręcznościowa', 'Arcade'), screens: 4, mosaic: [1, 2, 3] },
  { slug: 'pirates-den', title: "Pirates' Den", studio: 'Gameleons', year: '2008', genre: g('Gry karciane i w kości', 'Card and dice games'), screens: 4, mosaic: [1, 2, 4] },
  { slug: 'euro-football', title: 'Euro Football', genre: sport, screens: 3, mosaic: [1, 2, 3] },
  { slug: 'mr-schizoo', title: 'Mr Schizoo', genre: platform, screens: 4, mosaic: [1, 2, 3] },
  { slug: '4x4-extreme-rally-world-tour', title: '4x4 Extreme Rally World Tour', studio: 'Gameleons', genre: racing, screens: 3, mosaic: [1, 2, 3] },
  { slug: 'bubu-2', title: 'Bubu 2: Power Pants', genre: platform, screens: 2, mosaic: [1, 2] },
];

/** Kolejność kafli w mozaice: na zmianę gry, żeby obok siebie nie stały ekrany tej samej gry */
export const mosaic: { slug: string; n: number }[] = (() => {
  const out: { slug: string; n: number }[] = [];
  const max = Math.max(...games.map((x) => x.mosaic.length));
  for (let round = 0; round < max; round++) for (const x of games) if (x.mosaic[round]) out.push({ slug: x.slug, n: x.mosaic[round] });
  return out;
})();

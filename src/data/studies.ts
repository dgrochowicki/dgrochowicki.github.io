import type { L10n } from '../lib/i18n';

/**
 * Case studies w nowym szablonie (redesign): strona składa się z bloków w dowolnej kolejności.
 * Obrazy: klucze w src/img/ bez rozszerzenia. Brakujący obraz = szary placeholder z nazwą klucza.
 * W tekstach **tak** daje pogrubienie.
 *
 * Bloki:
 *  text       etykieta | (pogrubione zdanie) + akapity
 *  items      etykieta | lista: tytuł + opis
 *  statement  etykieta | jedno duże zdanie (h3)
 *  image      obraz na całą szerokość (opcjonalny podpis)
 *  screens    kadr z ekranami aplikacji (Screens.astro)
 *  decisions  etykieta | wstęp, potem decyzje (typ Decision)
 *  gallery    kilka obrazów w rzędzie + podpis
 *  effect     etykieta | duże zdanie | liczby
 *  lesson     wniosek (jak w case'ach Tidio)
 *  reviews    etykieta, pod nią karty z opiniami w 4 kolumnach (pusta lista = sekcja ukryta)
 *  divider: linia nad blokiem; joined: doklejony do poprzedniego (np. Problem + Wyzwania)
 */
/** Opinia ze sklepu, cytowana dosłownie. col = kolumna (1–4), w której stoi karta */
export type Review = { author: string; stars: number; text: string; col: number };

/** Decyzja: kadr z ekranami, opcjonalnie galeria pod nim (24 px), opcjonalnie tytuł | opis; half = dwie obok siebie */
export type Decision = { title?: string; text?: string; screens?: string[]; gallery?: { images: string[]; caption?: string }; half?: boolean };

export type Block = { divider?: boolean; /** Doklejony do poprzedniego bloku: bez linii, odstęp 64 zamiast 80 + 80 */ joined?: boolean } & (
  | { type: 'text'; label: string; lead?: string; text: string[] }
  | { type: 'items'; label: string; items: { title: string; text: string }[] }
  | { type: 'statement'; label: string; text: string }
  | { type: 'image'; image: string; caption?: string }
  | { type: 'screens'; screens: string[]; tone?: 'tint' | 'soft'; align?: 'center' | 'start'; ratio?: 'wide' }
  | { type: 'decisions'; label: string; text?: string; items: Decision[] }
  | { type: 'gallery'; images: string[]; caption?: string }
  | { type: 'effect'; label: string; text: string; stats: { value: string; label: string; /** Liczba pełnych gwiazdek (z 5) pod wartością */ stars?: number }[] }
  | { type: 'lesson'; text: string }
  /** Opinie użytkowników (prawdziwe, ze sklepu): gwiazdki, cytat, autor, źródło i data */
  | { type: 'reviews'; label: string; items: Review[] }
);

export type StudyContent = {
  /** Eyebrow nad tytułem (Geist Mono) */
  label: string;
  title: string;
  summary: string;
  /** Rząd pod leadem: tytuł z kreską + wartość */
  meta: { title: string; text: string }[];
  blocks: Block[];
};
export type Study = {
  slug: string;
  cover: string;
  /** Następny projekt na dole strony */
  next: { href: string; title: string };
  content: L10n<StudyContent>;
};

const cr = 'studies/child-reward';

export const studies: Study[] = [
  {
    slug: 'child-reward',
    cover: `${cr}/cover`,
    next: { href: 'portfolio/coresender', title: 'Coresender' },
    content: {
      pl: {
        label: 'Mobile app · iOS i Android',
        title: 'Child Reward: aplikacja mobilna do obowiązków, rutyn i nagród dla dzieci.',
        summary: 'Aplikacja dla rodzin, w której dziecko zbiera gwiazdki za domowe zadania i wymienia je na nagrody. Odpowiadałem za projekt produktu, strukturę, przepływy, interfejs, identyfikację i ilustrowane postacie.',
        meta: [
          { title: 'Rola', text: 'Product / UI designer' },
          { title: 'Zespół', text: 'Projektant, Developer' },
          { title: 'Klient', text: 'Bartosz Smyk' },
          { title: 'Data', text: '2019' },
        ],
        blocks: [
          {
            type: 'text',
            label: 'Kontekst i background',
            lead: 'Klient miał prototyp. Potrzebował produktu.',
            text: ['Bartosz przyszedł z wireframe’ami i działającym MVP. Logika była gotowa: zadania, gwiazdki, nagrody. Brakowało projektu, który zamieni ją w aplikację gotową do sklepów.'],
          },
          { type: 'screens', screens: [1, 2, 3, 4].map((n) => `${cr}/proto-${n}`), tone: 'soft', align: 'start', ratio: 'wide' },
          {
            type: 'text',
            label: 'Problem',
            lead: 'Tabelka z naklejkami działa tydzień. Prototyp przeniósł ją do telefonu.',
            text: [
              'Rodzice motywują dzieci tabelkami i obietnicami nagród. Po kilku dniach wszystko zależy od tego, czy **rodzic pamięta, przypomina i liczy**. Dziecko nie widzi, ile mu brakuje do nagrody, więc **motywacja gaśnie**.',
              'Klient miał już działający prototyp, który liczył gwiazdki, ale był narzędziem dla dorosłych: tabele z całego tygodnia, sumy i wykresy. Dziecko, które miało być głównym bohaterem, w aplikacji właściwie nie istniało.',
            ],
          },
          {
            type: 'items',
            joined: true,
            label: 'Wyzwania',
            items: [
              { title: 'Dwóch użytkowników', text: 'Rodzic chce kontroli i szybkości, dziecko zabawy i nagrody. Jeden produkt, często jeden telefon.' },
              { title: 'Dziecko, które nie czyta', text: 'Najmłodsi mają 3–4 lata. Wszystko, co ważne, musi działać przez obraz, kolor i ikonę.' },
              { title: 'Rodzic bez czasu', text: 'Jeśli zadanie dodaje się dłużej niż tabelkę na lodówce, rodzic wróci do tabelki.' },
            ],
          },
          { type: 'statement', divider: true, label: 'Cel', text: 'Kilka sekund dziennie dla rodzica. Powód do powrotu dla dziecka. Bez zmiany logiki, która już działała.' },
          {
            type: 'decisions',
            divider: true,
            label: 'Kluczowe decyzje',
            text: 'Cztery decyzje, które zamieniły tabelkę dla dorosłych w aplikację dla całej rodziny. Każda skraca czas rodzica albo daje dziecku powód, żeby wrócić.',
            items: [
              { title: 'Dzień, nie tydzień.', text: 'Zamiast tabeli z siedmiu dni: dzieci z awatarami, liczbą gwiazdek i pierścieniem postępu, a pod spodem zadania na dziś. Rodzic w sekundę wie, co się dzieje, a dziecko widzi krótką listę, którą da się skończyć.', screens: [`${cr}/panel-home`, `${cr}/panel-tasks`] },
              { title: 'Zatwierdzenie jednym dotknięciem.', text: 'Kto, co i kiedy zrobił, z przyciskiem „Confirm”. Rodzic weryfikuje, ale nie liczy.', screens: [`${cr}/notification`], half: true },
              { title: 'Zadanie w trzech dotknięciach.', text: 'Kategoria z ikoną, gotowa nazwa, suwak gwiazdek. Bez pustego formularza na start.', screens: [`${cr}/add-task`], half: true },
              { title: 'Nagrody, nie wypłata.', text: 'W prototypie sekcja nazywała się „Payout”, czyli wypłata. Zastąpiłem ją nagrodami z celem w gwiazdkach i statystykami postępu. Dziecko wie, po co się stara, a rodzic widzi, czy jest lepiej niż miesiąc temu.', screens: [`${cr}/list-rewards`, `${cr}/stats`] },
              { screens: [`${cr}/list-children`, `${cr}/add-child`, `${cr}/list-tasks`], gallery: { images: [`${cr}/avatars-2`, `${cr}/avatars-1`, `${cr}/icons`], caption: 'Avatary i ikony wykonane specjalnie do aplikacji' } },
            ],
          },

          {
            type: 'effect',
            divider: true,
            label: 'Efekt',
            text: 'W sklepach od 2019.\nRozwijana do dziś',
            stats: [
              { value: '100K+ pobrań', label: 'w Google Play' },
              { value: '4,5', label: 'Google Play (ok. 1,2K ocen)', stars: 4 },
              { value: '4,7', label: 'App Store', stars: 5 },
              { value: '7 lat na rynku', label: 'rozwijana do dziś (wersja 6.x)' },
            ],
          },
          { type: 'reviews', joined: true, label: 'Opinie', items: [
            // Prawdziwe opinie z Google Play (wybrane przez Dominika), cytowane dosłownie; autor: imię + inicjał nazwiska (bez pełnych nazwisk)
            { author: 'Kamil M.', stars: 5, col: 1, text: 'Bardzo ciekawy pomysł dla rodziców i dzieci. Apka ma bardzo fajny interfejs.' },
            { author: 'Anna C.', stars: 4, col: 1, text: 'I wonder if there are widgets with premium account. All other perks exept ads free are useless for me as I need only basics for my ADHD child, but widget with quick accepting done tasks would be perfect.' },
            { author: 'Sebastian P.', stars: 4, col: 2, text: "I miss a couple of functions: setting repeating tasks for weekdays only, closing app by hitting back button. Other than that after a day of testing it seems ok. So far the child likes it, too. We'll see how long her motivation to collect points will last. Probably it depends on the reward system that I will set up, so there's my part to all of this, too." },
            { author: 'Użytkownik Google', stars: 5, col: 3, text: 'Ciekawa aplikacja. Pomocna w organizacji czasu' },
            { author: 'Użytkownik Google', stars: 5, col: 4, text: 'Great app!' },
            { author: 'Użytkownik Google', stars: 5, col: 4, text: 'Polecam aplikacje dla wszystkich rodzicow.' },
          ] },
        ],
      },
      en: {
        label: 'Mobile app · iOS and Android',
        title: 'Child Reward: a mobile app for kids’ chores, routines and rewards.',
        summary: 'An app for families where kids collect stars for chores and exchange them for rewards. I was responsible for product design, structure, flows, interface, visual identity and the illustrated characters.',
        meta: [
          { title: 'Role', text: 'Product / UI designer' },
          { title: 'Team', text: 'Designer, Developer' },
          { title: 'Client', text: 'Bartosz Smyk' },
          { title: 'Date', text: '2019' },
        ],
        blocks: [
          {
            type: 'text',
            label: 'Context and background',
            lead: 'The client had a prototype. He needed a product.',
            text: ['Bartosz came with wireframes and a working MVP. The logic was ready: tasks, stars, rewards. What was missing was a design that would turn it into an app ready for the stores.'],
          },
          { type: 'screens', screens: [1, 2, 3, 4].map((n) => `${cr}/proto-${n}`), tone: 'soft', align: 'start', ratio: 'wide' },
          {
            type: 'text',
            label: 'Problem',
            lead: 'A sticker chart works for a week. The prototype moved it to the phone.',
            text: [
              'Parents motivate kids with charts and promised rewards. After a few days everything depends on whether the **parent remembers, reminds and counts**. The child can’t see how far they are from the reward, so **motivation fades**.',
              'The client already had a working prototype that counted stars, but it was a tool for adults: weekly tables, totals and charts. The child, who was meant to be the main character, barely existed in the app.',
            ],
          },
          {
            type: 'items',
            joined: true,
            label: 'Challenges',
            items: [
              { title: 'Two users', text: 'The parent wants control and speed, the child wants fun and rewards. One product, often one phone.' },
              { title: 'A child who can’t read', text: 'The youngest users are 3–4 years old. Everything important has to work through image, colour and icon.' },
              { title: 'A parent with no time', text: 'If adding a task takes longer than updating the chart on the fridge, the parent goes back to the chart.' },
            ],
          },
          { type: 'statement', divider: true, label: 'Goal', text: 'A few seconds a day for the parent. A reason to come back for the child. Without changing the logic that already worked.' },
          {
            type: 'decisions',
            divider: true,
            label: 'Key decisions',
            text: 'Four decisions that turned a table for adults into an app for the whole family. Each one saves the parent time or gives the child a reason to come back.',
            items: [
              { title: 'A day, not a week.', text: 'Instead of a seven-day table: kids with avatars, star counts and a progress ring, with today’s tasks below. The parent knows what’s going on in a second, and the child sees a short list they can finish.', screens: [`${cr}/panel-home`, `${cr}/panel-tasks`] },
              { title: 'Approval in one tap.', text: 'Who did what and when, with a “Confirm” button. The parent verifies, but doesn’t count.', screens: [`${cr}/notification`], half: true },
              { title: 'A task in three taps.', text: 'A category with an icon, a ready-made name, a star slider. No empty form to start with.', screens: [`${cr}/add-task`], half: true },
              { title: 'Rewards, not a payout.', text: 'In the prototype the section was called “Payout”. I replaced it with rewards that have a star goal, plus progress stats. The child knows what they’re working towards, and the parent sees whether it’s better than a month ago.', screens: [`${cr}/list-rewards`, `${cr}/stats`] },
              { screens: [`${cr}/list-children`, `${cr}/add-child`, `${cr}/list-tasks`], gallery: { images: [`${cr}/avatars-2`, `${cr}/avatars-1`, `${cr}/icons`], caption: 'Avatars and icons made specifically for the app' } },
            ],
          },

          {
            type: 'effect',
            divider: true,
            label: 'Outcome',
            text: 'In the stores since 2019.\nStill being developed',
            stats: [
              { value: '100K+ downloads', label: 'on Google Play' },
              { value: '4.5', label: 'Google Play (approx. 1.2K ratings)', stars: 4 },
              { value: '4.7', label: 'App Store', stars: 5 },
              { value: '7 years on the market', label: 'still developed (version 6.x)' },
            ],
          },
          { type: 'reviews', joined: true, label: 'Reviews', items: [
            // Prawdziwe opinie z Google Play (chosen by Dominik), quoted verbatim
            { author: 'Kamil M.', stars: 5, col: 1, text: 'Bardzo ciekawy pomysł dla rodziców i dzieci. Apka ma bardzo fajny interfejs.' },
            { author: 'Anna C.', stars: 4, col: 1, text: 'I wonder if there are widgets with premium account. All other perks exept ads free are useless for me as I need only basics for my ADHD child, but widget with quick accepting done tasks would be perfect.' },
            { author: 'Sebastian P.', stars: 4, col: 2, text: "I miss a couple of functions: setting repeating tasks for weekdays only, closing app by hitting back button. Other than that after a day of testing it seems ok. So far the child likes it, too. We'll see how long her motivation to collect points will last. Probably it depends on the reward system that I will set up, so there's my part to all of this, too." },
            { author: 'A Google user', stars: 5, col: 3, text: 'Ciekawa aplikacja. Pomocna w organizacji czasu' },
            { author: 'A Google user', stars: 5, col: 4, text: 'Great app!' },
            { author: 'A Google user', stars: 5, col: 4, text: 'Polecam aplikacje dla wszystkich rodzicow.' },
          ] },
        ],
      },
    },
  },
];

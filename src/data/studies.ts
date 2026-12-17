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
 *  cases      etykieta | opis, pod spodem rząd case'ów Tidio
 *  divider: linia nad blokiem; joined: doklejony do poprzedniego (np. Problem + Wyzwania)
 */
/** Opinia ze sklepu, cytowana dosłownie. col = kolumna (1–4), w której stoi karta */
export type Review = { author: string; stars: number; text: string; col: number };

/** Decyzja: kadr z ekranami, opcjonalnie galeria pod nim (24 px), opcjonalnie tytuł | opis; half = dwie obok siebie */
export type Decision = { /** Przesuwany rząd ekranów (Screens scroll) */ scroll?: boolean; /** Mała etykieta nad tytułem (np. „Etap 1 · LLM”) */ tag?: string; title?: string; text?: string; /** Lista pod opisem (np. co się zmieniło) */ list?: string[]; /** Lista jak w Wyzwaniach: pogrubiony tytuł + opis */ defs?: { title: string; text: string }[]; /** Moduł zamiast obrazu: demo Suggestions, menu przed/po */ widget?: 'menus'; screens?: string[]; /** Zrzuty panelu (desktop) zamiast ekranów telefonu */ desktop?: boolean; gallery?: { images: string[]; caption?: string }; half?: boolean };

export type Block = { divider?: boolean; /** Doklejony do poprzedniego bloku: bez linii, odstęp 64 zamiast 80 + 80 */ joined?: boolean; /** Bliżej poprzedniego bloku: bez linii, odstęp 80 zamiast 80 + 80 */ near?: boolean } & (
  | { type: 'text'; label: string; lead?: string; text: string[] }
  | { type: 'items'; label: string; items: { title: string; text: string }[] }
  | { type: 'statement'; label: string; text: string }
  | { type: 'image'; image: string; caption?: string }
  | { type: 'screens'; screens: string[]; tone?: 'tint' | 'soft'; align?: 'center' | 'start'; ratio?: 'wide'; desktop?: boolean; bleed?: boolean; scroll?: boolean }
  | { type: 'decisions'; label: string; text?: string; items: Decision[] }
  | { type: 'gallery'; images: string[]; caption?: string }
  | { type: 'effect'; label: string; text: string; stats: { value: string; label: string; /** Liczba pełnych gwiazdek (z 5) pod wartością */ stars?: number }[] }
  | { type: 'lesson'; text: string }
  /** Opinie użytkowników (prawdziwe, ze sklepu): gwiazdki, cytat, autor, źródło i data */
  | { type: 'reviews'; label: string; items: Review[] }
  /** Rząd case'ów Tidio (jak na głównej) */
  | { type: 'cases'; label: string; text?: string }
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
  /** Okładka jako zrzut panelu w kadrze (Screens desktop) zamiast gotowej grafiki */
  coverScreens?: boolean;
  /** Link do działającej wersji (przycisk pod leadem) */
  url?: string;
  /** Krótka nazwa (np. w „Następny case study”) */
  name: string;
  content: L10n<StudyContent>;
};

const cr = 'studies/child-reward';
const co = 'studies/coresender';
const ly = 'studies/lyro';
const au = 'studies/aurora';
const se = 'studies/sendria';

export const studies: Study[] = [
  {
    slug: 'lyro',
    cover: `${ly}/cover`,
    name: 'Lyro AI Agent',
    content: {
      pl: {
        label: 'SaaS B2B · AI',
        title: 'Lyro: agent AI od pierwszej wersji do pełnoprawnego członka zespołu supportu.',
        summary: 'Lyro zaczynał jako agent, który odpowiada na pytania z bazy wiedzy. Dziś to pełnoprawny członek zespołu supportu: ma wiedzę, zasady zachowania, kanały i dane o skuteczności. Projektowałem go od pierwszej wersji przez ponad trzy lata.',
        meta: [
          { title: 'Rola', text: 'Product designer, UX/UI' },
          { title: 'Zespół', text: 'PM, EM, QA, 3 BE, do 4 FE' },
          { title: 'Klient', text: 'Tidio' },
          { title: 'Data', text: '2023–2026' },
        ],
        blocks: [
          {
            type: 'text',
            label: 'Kontekst i background',
            lead: 'Pierwszy agent AI w Tidio.',
            text: [
              'Tidio to platforma do obsługi klienta, z której korzysta ponad 300 tys. firm. Wcześniej automatyzowaliśmy obsługę klienta za pomocą chatbotów. Potem nadeszła rewolucja: pojawiły się pierwsze duże modele językowe. Lyro był odpowiedzią na tę zmianę, pierwszym konwersacyjnym agentem AI w firmie i najszybciej rosnącym produktem w jej historii. Rozmawia z klientami w imieniu firmy: odpowiada na podstawie dodanej wiedzy i instrukcji, a gdy trzeba, oddaje rozmowę ludziom.',
              'Projektowałem go od pierwszej wersji: strukturę produktu, kolejne funkcje i dane, które mówią, co poprawić.',
            ],
          },
          {
            type: 'text',
            divider: true,
            label: 'Problem',
            lead: 'Agent rósł szybciej niż jego model.',
            text: ['Modele językowe zmieniały się co kilka miesięcy, a klienci co tydzień zgłaszali nowe potrzeby. Każda funkcja dokładała własne miejsce w produkcie. Trzeba było **dokładać możliwości bez dokładania chaosu** i co jakiś czas przebudować model, a nie tylko ekrany.'],
          },
          {
            type: 'items',
            joined: true,
            label: 'Wyzwania',
            items: [
              { title: 'Zaufanie', text: 'Klienci bali się, że AI powie coś niewłaściwego ich klientom. Zanim agent zacznie rozmawiać, trzeba pokazać, jak odpowie.' },
              { title: 'Granice wiedzy', text: 'Agent mówi w imieniu firmy. Musi wiedzieć, czego nie wie, i komu co może powiedzieć.' },
              { title: 'Ludzie w pętli', text: 'Kiedy agent oddaje rozmowę konsultantowi i co robi, gdy nikogo nie ma.' },
              { title: 'Tempo zmian', text: 'Rozwiązania sprzed roku zaczynały przeszkadzać, bo modele potrafiły już więcej.' },
            ],
          },
          { type: 'statement', divider: true, label: 'Cel', text: 'Agent, któremu firma ufa i którego rozumie: wie, co umie, jak się zachowuje i co poprawić.' },
          {
            type: 'text',
            divider: true,
            label: 'Co projektowałem',
            lead: 'Ponad trzy lata w jednym produkcie.',
            text: ['Przez ten czas Lyro urósł z jednej funkcji, odpowiedzi z FAQ pobranego ze strony klienta, do agenta, który działa jak członek zespołu. Nie da się opisać wszystkiego, więc poniżej idę po obszarach produktu, tak jak układa je menu: czym jest dany obszar i jakie decyzje go ukształtowały. Pełne historie najważniejszych zmian są w osobnych case studies. Stan na listopad 2026.'],
          },
          {
            type: 'decisions',
            near: true,
            label: 'Onboarding i Hub',
            text: 'Onboarding prowadzi przez konfigurację agenta w pięciu krokach: kim jest, co wie o firmie i produktach, jak się zachowuje i gdzie odpowiada. Potem Hub staje się stroną startową: pokazuje skuteczność agenta i podpowiada kolejny krok.',
            items: [
              { title: 'Agent jak nowa osoba w zespole.', text: 'Onboarding w pierwszej osobie: „I’m joining your team. Set me up in a few minutes.”', screens: ['onboarding/setup', 'onboarding/hub'], desktop: true, scroll: true },
            ],
          },
          {
            type: 'decisions',
            divider: true,
            label: 'Knowledge',
            text: 'Miejsce, w którym gromadzi się to, co Lyro wie. Na początku Lyro pobierało FAQ ze strony klienta i tworzyło z niego pary Q&A. Dziś użytkownik dodaje wiedzę z różnych źródeł, sprawdza w Suggestions, czego Lyro nie wiedział, i uzupełnia te braki.',
            items: [
              { title: 'Data sources', text: 'Źródła wiedzy. Wszystko, z czego agent odpowiada, w jednej tabeli: Q&A dodane ręcznie albo zapisane z inboxa, strony internetowe, pliki PDF i CSV oraz Zendesk. Przy każdym źródle widać, czy korzysta z niego Lyro, czy Copilot, i dla jakiej grupy odbiorców jest dostępne. Przycisk Ask otwiera agenta, który pomaga zarządzać tą wiedzą.', screens: [`${ly}/data-sources`, `${ly}/add-knowledge`, `${ly}/ask-start`, `${ly}/ask`], desktop: true, scroll: true },
              { title: 'Suggestions', text: 'Czego Lyro nie wiedział. Zamiast traktować pytania bez odpowiedzi jako porażkę agenta, zrobiliśmy z nich miejsce do uzupełniania wiedzy. Powtarzające się pytania są pogrupowane i opisane tematem, więc widać, które wraca najczęściej i od czego zacząć. Z każdej sugestii można od razu dodać brakującą wiedzę.', screens: [`${ly}/suggestions`, `${ly}/suggestions-review`], desktop: true, scroll: true },
            ],
          },
          {
            type: 'decisions',
            divider: true,
            label: 'Behavior',
            text: 'Instrukcje, zasady i połączenia z innymi systemami.',
            items: [
              { title: 'Pięć części.', defs: [
                { title: 'Guidance', text: 'Wskazówki komunikacji, np. ton głosu, pisane jako instrukcje.' },
                { title: 'Handoff', text: 'Zasady przekazywania rozmów ludzkim agentom. Prośba o pomoc człowieka o 3 w nocy to inna sytuacja niż w godzinach pracy. Dlatego domyślne zachowanie zależy od tego, czy zespół jest online, a wyjątki opisuje się zwykłym językiem.' },
                { title: 'Proactive roles', text: 'Agent sam zaczyna rozmowę po zadanym wyzwalaczu.' },
                { title: 'Procedures', text: 'Rozbudowane instrukcje krok po kroku, z warunkami opartymi na contact properties, handoffami, Actions i MCP.' },
                { title: 'Actions & MCP', text: 'Połączenia z zewnętrznymi API.' },
              ], screens: [`home/behavior`, `${ly}/handoff`, `${ly}/procedure-editor`], desktop: true, scroll: true },
              { title: 'Proactive roles', text: 'Agent zaczyna pierwszy. Osobny rodzaj zachowania: zamiast czekać na pytanie, agent sam odzywa się do klienta, gdy zajdzie zadany wyzwalacz.', screens: [`${ly}/proactive-roles`, `${ly}/proactive-editor`], desktop: true, scroll: true },
            ],
          },
          {
            type: 'decisions',
            divider: true,
            label: 'Playground',
            text: 'Rozmowa z agentem, zanim porozmawia z pierwszym klientem. Jest w Lyro od pierwszej wersji.',
            items: [
              { title: 'Test przed startem.', text: 'Zaprojektowałem go w dwóch wersjach, dla live chatu i dla e-maila, bo odpowiedzi w tych kanałach wyglądają inaczej. Obok panel Review: z jakich źródeł wiedzy, akcji i wskazówek agent skorzystał w odpowiedzi.', screens: [`${ly}/playground`, `${ly}/playground-email`], desktop: true, scroll: true },
            ],
          },
          {
            type: 'decisions',
            divider: true,
            label: 'Channels',
            text: 'Live chat, Messenger, Instagram, WhatsApp i e-mail.',
            items: [
              { title: 'Kanały w menu, nie w ustawieniach.', text: 'Kanały były wcześniej schowane w Configure. Zaproponowałem wyniesienie ich do menu, żeby od razu było widać, gdzie agent jest dostępny i że można to ustawić. Tu decyduje się też, czy Lyro odpowiada zawsze, czy tylko wtedy, gdy zespół jest offline.', screens: [`${ly}/channels`, `${ly}/channels-email`], desktop: true, scroll: true },
            ],
          },
          {
            type: 'items',
            divider: true,
            label: 'Configure',
            items: [
              { title: 'General settings', text: 'Imię, języki i dostęp do contact properties oraz departamentów.' },
              { title: 'Audiences', text: 'Zarządzanie grupami odbiorców. Zamiast osobnych baz wiedzy dla różnych klientów: grupy budowane z kanałów i warunków. Baza zostaje jedna, a grupy tylko zawężają, kto widzi dane źródło. Później ten sam mechanizm trafił do Guidance, Procedures i Actions.' },
              { title: 'Copilot', text: 'Podpowiedzi odpowiedzi dla konsultantów w inboxie i ich źródło: sama wiedza albo także ogólna wiedza modelu. Copilot był też krokiem do zaufania: zespół na co dzień sprawdzał odpowiedzi AI i sam przekonywał się, że warto przejść na w pełni autonomicznego agenta.' },
            ],
          },
          {
            type: 'decisions',
            divider: true,
            label: 'Kierunek rozwoju',
            text: 'Ostatnia propozycja przed moim odejściem, oparta na feedbacku użytkowników, którzy gubili się między Configure a pozostałymi ustawieniami. Nie została wdrożona.',
            items: [
              { title: 'Profil na samej górze.', text: 'Tożsamość, sposób mówienia i współpraca z ludźmi w jednym miejscu, na górze nawigacji, z podglądem rozmowy. Koncepcja, niewdrożona przed moim odejściem.', screens: [`${ly}/profile`], desktop: true },
              { title: 'Upraszczać model, nie interfejs.', text: 'Gdy użytkownik widzi pięć rzeczy tam, gdzie jest jedna, poprawki w UI nie pomogą. Po lewej menu z produkcji (stan na listopad 2026), po prawej moja propozycja, niewdrożona przed moim odejściem.', widget: 'menus', defs: [
                { title: 'Profile', text: 'Przeniesiony na górę, zaraz pod Hub. Configure znika z menu.' },
                { title: 'Roles', text: 'Guidance, Handoff i Procedures łączą się w jedno miejsce na to, co agent ma zrobić w danej sytuacji.' },
                { title: 'Connectors & MCP', text: 'Actions & MCP wychodzą z Behavior, bo integracje nie są zachowaniem agenta.' },
                { title: 'Audiences', text: 'Wcześniej w Configure, trafiają do Connectors & MCP, bo korzysta z nich cały agent.' },
                { title: 'Behavior', text: 'Dwie pozycje zamiast pięciu.' },
                { title: 'Najwyższy poziom', text: 'Jedna pozycja więcej, ale każda ma jasny zakres i nic nie chowa się w ustawieniach.' },
              ] },
            ],
          },
          {
            type: 'text',
            divider: true,
            label: 'Co mnie zaskoczyło',
            text: [
              'Dwie rzeczy. Po pierwsze, bardzo dużo zależy od zespołu ML, który rozwija część po stronie modeli językowych. Projektowanie agenta to stała koordynacja kilku zespołów, a nie tylko praca nad interfejsem.',
              'Po drugie, tempo. Modele językowe zmieniały się tak szybko, że rozwiązania sprzed roku zaczynały nam przeszkadzać. Dlatego dziś, projektując dla AI, zakładam, że część decyzji trzeba będzie wkrótce przemyśleć od nowa, i staram się, żeby model produktu to wytrzymał.',
            ],
          },
          {
            type: 'effect',
            divider: true,
            label: 'Efekt',
            text: 'Od pierwszej wersji\ndo członka zespołu.',
            stats: [
              { value: '0→1', label: 'od pierwszej wersji, ponad 3 lata' },
              { value: '72%', label: 'rozmów Lyro rozwiązuje bez udziału konsultanta (dane Tidio, stan na koniec 2026)' },
              { value: 'Nr 1', label: 'w G2 AI CX Agent Evaluations 2026, 92% zgodności z politykami firmy' },
              { value: '300K+', label: 'firm korzysta z Tidio' },
            ],
          },
          { type: 'cases', divider: true, label: 'Więcej z Lyro', text: 'Szczegółowe case studies poszczególnych części agenta.' },
        ],
      },
      en: {
        label: 'B2B SaaS · AI',
        title: 'Lyro: an AI agent from its first version to a full member of the support team.',
        summary: 'Lyro started as an agent that answers questions from a knowledge base. Today it is a full member of the support team: it has knowledge, rules of behaviour, channels and data on how well it performs. I designed it for over three years, starting with the first version.',
        meta: [
          { title: 'Role', text: 'Product designer, UX/UI' },
          { title: 'Team', text: 'PM, EM, QA, 3 BE, up to 4 FE' },
          { title: 'Client', text: 'Tidio' },
          { title: 'Date', text: '2023–2026' },
        ],
        blocks: [
          {
            type: 'text',
            label: 'Context and background',
            lead: "Tidio's first AI agent.",
            text: [
              "Tidio is a customer service platform used by 300K+ businesses. We built customer service automation there on chatbots, until a revolution came: the first large language models. Lyro was the answer to that shift, the company's first conversational AI agent and the fastest-growing product in its history. It talks to customers on behalf of a business: it answers from the knowledge and instructions it was given and, when needed, hands the conversation over to people.",
              'I designed it from the first version: the product structure, the features that followed and the data that shows what to improve.',
            ],
          },
          {
            type: 'text',
            divider: true,
            label: 'Problem',
            lead: 'The agent grew faster than its model.',
            text: ['Language models changed every few months, and customers reported new needs every week. Each feature added its own place in the product. We had to **add capabilities without adding chaos**, and every so often rebuild the model, not just the screens.'],
          },
          {
            type: 'items',
            joined: true,
            label: 'Challenges',
            items: [
              { title: 'Trust', text: 'Customers were afraid the AI would say something wrong to their customers. Before the agent talks to anyone, you have to show how it will answer.' },
              { title: 'Knowledge boundaries', text: 'The agent speaks for the business. It has to know what it does not know, and what it can say to whom.' },
              { title: 'People in the loop', text: 'When the agent hands a conversation over to a human, and what it does when no one is available.' },
              { title: 'Pace of change', text: 'Solutions from a year ago started getting in the way, because the models could already do more.' },
            ],
          },
          { type: 'statement', divider: true, label: 'Goal', text: 'An agent a business trusts and understands: it knows what it can do, how it behaves and what to improve.' },
          {
            type: 'text',
            divider: true,
            label: 'What I designed',
            lead: 'Over three years in one product.',
            text: ['In that time Lyro grew from a single feature, answers from the FAQ pulled from the customer’s website, into an agent that works like a member of the team. There is no way to describe everything, so below I go through the product area by area, in the order of the menu: what each area is and which decisions shaped it. The full stories of the most important changes are in separate case studies. As of November 2026.'],
          },
          {
            type: 'decisions',
            near: true,
            label: 'Onboarding and Hub',
            text: 'Onboarding walks through setting up the agent in five steps: who it is, what it knows about the company and its products, how it behaves and where it responds. After that the Hub becomes the home page: it shows how the agent performs and suggests the next step.',
            items: [
              { title: 'The agent as a new teammate.', text: 'Onboarding in the first person: “I’m joining your team. Set me up in a few minutes.”', screens: ['onboarding/setup', 'onboarding/hub'], desktop: true, scroll: true },
            ],
          },
          {
            type: 'decisions',
            divider: true,
            label: 'Knowledge',
            text: 'The place that holds what Lyro knows. At first Lyro pulled the FAQ from the customer’s website and turned it into Q&A pairs. Today users add knowledge from different sources, check in Suggestions what Lyro did not know, and fill those gaps.',
            items: [
              { title: 'Data sources', text: 'Where knowledge comes from. Everything the agent answers from, in one table: Q&As added by hand or saved from the inbox, web pages, PDF and CSV files, and Zendesk. Each source shows whether Lyro or Copilot uses it, and which audience it is available to. The Ask button opens an agent that helps manage this knowledge.', screens: [`${ly}/data-sources`, `${ly}/add-knowledge`, `${ly}/ask-start`, `${ly}/ask`], desktop: true, scroll: true },
              { title: 'Suggestions', text: 'What Lyro did not know. Instead of treating unanswered questions as the agent’s failure, we turned them into a place to fill knowledge gaps. Repeated questions are grouped and labelled with a topic, so you can see which one comes back most often and where to start. Missing knowledge can be added straight from each suggestion.', screens: [`${ly}/suggestions`, `${ly}/suggestions-review`], desktop: true, scroll: true },
            ],
          },
          {
            type: 'decisions',
            divider: true,
            label: 'Behavior',
            text: 'Instructions, rules and connections to other systems.',
            items: [
              { title: 'Five parts.', defs: [
                { title: 'Guidance', text: 'Communication guidelines, e.g. tone of voice, written as instructions.' },
                { title: 'Handoff', text: 'Rules for handing conversations over to human agents. Asking for a human at 3 a.m. is a different situation than during working hours. So the default depends on whether the team is online, and exceptions are described in plain language.' },
                { title: 'Proactive roles', text: 'The agent starts a conversation on a set trigger.' },
                { title: 'Procedures', text: 'Detailed step-by-step instructions with conditions based on contact properties, handoffs, Actions and MCP.' },
                { title: 'Actions & MCP', text: 'Connections to external APIs.' },
              ], screens: [`home/behavior`, `${ly}/handoff`, `${ly}/procedure-editor`], desktop: true, scroll: true },
              { title: 'Proactive roles', text: 'The agent goes first. A different kind of behaviour: instead of waiting for a question, the agent reaches out to the customer when a set trigger occurs.', screens: [`${ly}/proactive-roles`, `${ly}/proactive-editor`], desktop: true, scroll: true },
            ],
          },
          {
            type: 'decisions',
            divider: true,
            label: 'Playground',
            text: 'A conversation with the agent before it talks to the first customer. Part of Lyro since the first version.',
            items: [
              { title: 'A test before launch.', text: 'I designed it in two versions, for live chat and for email, because answers look different in these channels. Alongside, the Review panel: which knowledge sources, actions and guidance the agent used in its answer.', screens: [`${ly}/playground`, `${ly}/playground-email`], desktop: true, scroll: true },
            ],
          },
          {
            type: 'decisions',
            divider: true,
            label: 'Channels',
            text: 'Live chat, Messenger, Instagram, WhatsApp and email.',
            items: [
              { title: 'Channels in the menu, not in settings.', text: 'Channels used to be tucked away in Configure. I proposed moving them into the menu, so it is clear at a glance where the agent is available and that this can be set. This is also where you decide whether Lyro always responds or only when the team is offline.', screens: [`${ly}/channels`, `${ly}/channels-email`], desktop: true, scroll: true },
            ],
          },
          {
            type: 'items',
            divider: true,
            label: 'Configure',
            items: [
              { title: 'General settings', text: 'Name, languages and access to contact properties and departments.' },
              { title: 'Audiences', text: 'Managing audience groups. Instead of separate knowledge bases for different customers: groups built from channels and conditions. The knowledge stays in one place, and groups only narrow down who sees a source. The same mechanism later went into Guidance, Procedures and Actions.' },
              { title: 'Copilot', text: 'Reply suggestions for human agents in the inbox, and their source: knowledge only or also the model’s general knowledge. Copilot was also a step towards trust: the team checked AI answers every day and saw for itself that moving to a fully autonomous agent was worth it.' },
            ],
          },
          {
            type: 'decisions',
            divider: true,
            label: 'Where it was heading',
            text: 'My last proposal before I left, based on feedback from users who got lost between Configure and the other settings. It was not shipped.',
            items: [
              { title: 'The profile at the very top.', text: 'Identity, tone of voice and how it works with people in one place, at the top of the navigation, with a conversation preview. A concept, not shipped before I left.', screens: [`${ly}/profile`], desktop: true },
              { title: 'Simplify the model, not the interface.', text: 'When users see five things where there is one, UI fixes will not help. On the left, the menu in production as of November 2026; on the right, my proposal, not shipped before I left.', widget: 'menus', defs: [
                { title: 'Profile', text: 'Moved to the top, right below Hub. Configure leaves the menu.' },
                { title: 'Roles', text: 'Guidance, Handoff and Procedures merge into one place for what the agent should do in a given situation.' },
                { title: 'Connectors & MCP', text: 'Actions & MCP move out of Behavior, because integrations are not the agent’s behaviour.' },
                { title: 'Audiences', text: 'Previously in Configure, they move to Connectors & MCP, because the whole agent uses them.' },
                { title: 'Behavior', text: 'Two items instead of five.' },
                { title: 'Top level', text: 'One more item, but each has a clear scope and nothing hides in settings.' },
              ] },
            ],
          },
          {
            type: 'text',
            divider: true,
            label: 'What surprised me',
            text: [
              'Two things. First, a lot depends on the ML team that develops the language model side. Designing an agent means constant coordination across several teams, not just interface work.',
              'Second, the pace. Language models changed so fast that solutions from a year earlier started getting in our way. So today, when designing for AI, I assume some decisions will soon need rethinking, and I try to make the product model able to handle that.',
            ],
          },
          {
            type: 'effect',
            divider: true,
            label: 'Outcome',
            text: 'From the first version\nto a member of the team.',
            stats: [
              { value: '0→1', label: 'from the first version, over 3 years' },
              { value: '72%', label: 'of conversations Lyro resolves without a human agent (Tidio data, as of late 2026)' },
              { value: 'No. 1', label: 'in G2 AI CX Agent Evaluations 2026, 92% policy compliance' },
              { value: '300K+', label: 'businesses use Tidio' },
            ],
          },
          { type: 'cases', divider: true, label: 'More from Lyro', text: 'Detailed case studies of individual parts of the agent.' },
        ],
      },
    },
  },
  {
    slug: 'child-reward',
    cover: `${cr}/cover`,
    name: 'Child Reward',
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
              { value: '4,6', label: 'Google Play (ok. 1,2K ocen)', stars: 4 },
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
        title: 'Child Reward: a mobile app for chores, routines and rewards for kids.',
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
            text: 'In the stores since 2019.\nStill in development.',
            stats: [
              { value: '100K+ downloads', label: 'on Google Play' },
              { value: '4.6', label: 'Google Play (approx. 1.2K ratings)', stars: 4 },
              { value: '4.7', label: 'App Store', stars: 5 },
              { value: '7 years on the market', label: 'still in development (version 6.x)' },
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
  {
    slug: 'coresender',
    cover: `${co}/cover`,
    name: 'Coresender',
    content: {
      pl: {
        label: 'SaaS B2B · Web',
        title: 'Coresender: platforma do wysyłki i monitorowania maili transakcyjnych i marketingowych.',
        summary: 'Platforma do wysyłki i monitorowania maili transakcyjnych i marketingowych przez SMTP i API. Zaprojektowałem ją od zera: panel, landing page i design system.',
        meta: [
          { title: 'Rola', text: 'Product designer, UX/UI' },
          { title: 'Zespół', text: 'Product designer, PM, FE, BE' },
          { title: 'Klient', text: 'Omnicorp' },
          { title: 'Data', text: '2019–2021' },
        ],
        blocks: [
          {
            type: 'text',
            label: 'Kontekst i background',
            lead: 'Nowy produkt. Bez niczego na start.',
            text: ['Omnicorp budował od podstaw narzędzie do masowej wysyłki maili. Nie było poprzedniej wersji ani gotowego interfejsu. Zaczęliśmy od wireframe’ów, potem powstały panel i landing page, a na końcu design system, który spiął całość.'],
          },
          { type: 'screens', screens: [1, 2, 3].map((n) => `${co}/wireframe-${n}`), bleed: true },
          {
            type: 'text',
            label: 'Problem',
            lead: 'Wysłać to połowa pracy. Druga to wiedzieć, co stało się z mailem.',
            text: ['Firma, która wysyła tysiące maili, musi wiedzieć, **czy dotarły, dlaczego się odbiły i kto je otworzył**. Zanim wyśle pierwszy, musi też poprawnie skonfigurować domeny, klucze i serwery SMTP. Narzędzie miało sprawić, że ani jedno, ani drugie **nie wymaga zgadywania**.'],
          },
          {
            type: 'items',
            joined: true,
            label: 'Wyzwania',
            items: [
              { title: 'Dwóch użytkowników', text: 'Developer integruje SMTP i API, marketer importuje listy i wysyła kampanie. Jeden panel dla obu.' },
              { title: 'Techniczna konfiguracja', text: 'Domeny, DNS, klucze, webhooki. Jeden błąd i maile nie dochodzą, a użytkownik nie wie dlaczego.' },
              { title: 'Skala danych', text: 'Miliony wiadomości i zdarzeń. Trzeba w kilka sekund znaleźć jedną i zrozumieć, co się z nią stało.' },
            ],
          },
          { type: 'statement', divider: true, label: 'Cel', text: 'Narzędzie wygodne i sprawne. Konfiguracja bez zgadywania, status każdej wiadomości na wyciągnięcie ręki.' },
          {
            type: 'decisions',
            divider: true,
            label: 'Kluczowe decyzje',
            text: 'Mniej zgadywania na każdym etapie: od konfiguracji konta po sprawdzenie, co stało się z jedną wiadomością.',
            items: [
              { title: 'Konfiguracja jako lista kroków.', text: 'Każda organizacja przechodzi ręczną weryfikację. Zamiast blokady: pasek „Setup completed”, lista czterech kroków i przycisk „Do it” przy każdym brakującym. Użytkownik zawsze wie, co zostało.', screens: [`${co}/setup`], desktop: true },
              { title: 'Każda wiadomość ma historię.', text: 'Status na liście, a w szczegółach oś zdarzeń: przyjęta, dostarczona, otwarta, kliknięta.', screens: [`${co}/message-history`], desktop: true },
              { title: 'Pusty stan, który uczy.', text: 'Brak kluczy API to nie pusta tabela, tylko wyjaśnienie, do czego służą, i jeden przycisk.', screens: [`${co}/empty-api-keys`], desktop: true, half: true },
              { title: 'Liczby, które mówią, co zrobić.', text: 'Pięć wskaźników dostarczalności z kolorem statusu, a pod spodem rozbicie na konta wysyłkowe.', screens: [`${co}/statistics`], desktop: true, half: true },
              { title: 'Import bez zgadywania.', text: 'Dopasowanie kolumn z podglądem danych i stanem każdej kolumny: dopasowana, pominięta, niedopasowana.', screens: [`${co}/import`], desktop: true },
            ],
          },
          {
            type: 'text',
            divider: true,
            label: 'Design system jako baza.',
            text: ['Po panelu i landingu zebrałem wszystko w jeden system: skale kolorów, typografię, przyciski, pola i kontrolki. Nowe ekrany powstawały z gotowych elementów, a produkt wyglądał spójnie od strony logowania po landing.'],
          },
          { type: 'image', image: `${co}/design-system` },
          {
            type: 'effect',
            divider: true,
            label: 'Efekt',
            text: 'Od zera do kompletnego produktu. Panel, landing page, design system.',
            stats: [
              { value: '60+', label: 'ekranów panelu, ze stanami pustymi i błędami' },
              { value: '3', label: 'części produktu: panel, landing page, design system' },
              { value: '84', label: 'komponenty i warianty' },
              { value: '2', label: 'typy wysyłki: transakcyjna (SMTP, API) i marketingowa' },
            ],
          },
          { type: 'image', image: `${co}/landing` },
        ],
      },
      en: {
        label: 'B2B SaaS · Web',
        title: 'Coresender: a platform for sending and monitoring transactional and marketing email.',
        summary: 'A platform for sending and monitoring transactional and marketing emails via SMTP and API. I designed it from scratch: the app, the landing page and the design system.',
        meta: [
          { title: 'Role', text: 'Product designer, UX/UI' },
          { title: 'Team', text: 'Product designer, PM, FE, BE' },
          { title: 'Client', text: 'Omnicorp' },
          { title: 'Date', text: '2019–2021' },
        ],
        blocks: [
          {
            type: 'text',
            label: 'Context and background',
            lead: 'A new product. Nothing to start from.',
            text: ['Omnicorp was building a bulk email tool from the ground up. There was no previous version and no existing interface. We started with wireframes, then came the app and the landing page, and finally a design system that tied it all together.'],
          },
          { type: 'screens', screens: [1, 2, 3].map((n) => `${co}/wireframe-${n}`), bleed: true },
          {
            type: 'text',
            label: 'Problem',
            lead: 'Sending is half the job. The other half is knowing what happened to the email.',
            text: ['A company sending thousands of emails needs to know **whether they arrived, why they bounced and who opened them**. Before sending the first one, it also has to set up domains, keys and SMTP servers correctly. The tool had to make sure **neither requires guesswork**.'],
          },
          {
            type: 'items',
            joined: true,
            label: 'Challenges',
            items: [
              { title: 'Two users', text: 'A developer integrates SMTP and the API, a marketer imports lists and sends campaigns. One app for both.' },
              { title: 'Technical setup', text: 'Domains, DNS, keys, webhooks. One mistake and emails don’t arrive, and the user doesn’t know why.' },
              { title: 'Scale of data', text: 'Millions of messages and events. You need to find one in seconds and understand what happened to it.' },
            ],
          },
          { type: 'statement', divider: true, label: 'Goal', text: 'A tool that is easy and efficient to use. Setup without guesswork, the status of every message within reach.' },
          {
            type: 'decisions',
            divider: true,
            label: 'Key decisions',
            text: 'Less guesswork at every step: from setting up an account to checking what happened to a single message.',
            items: [
              { title: 'Setup as a list of steps.', text: 'Every organisation goes through manual verification. Instead of a block: a “Setup completed” bar, a list of four steps and a “Do it” button next to each missing one. The user always knows what’s left.', screens: [`${co}/setup`], desktop: true },
              { title: 'Every message has a history.', text: 'Status in the list, and in the details a timeline of events: accepted, delivered, opened, clicked.', screens: [`${co}/message-history`], desktop: true },
              { title: 'An empty state that teaches.', text: 'With no API keys, you get an explanation of what they’re for and a single button, not an empty table.', screens: [`${co}/empty-api-keys`], desktop: true, half: true },
              { title: 'Numbers that tell you what to do.', text: 'Five deliverability metrics with a status colour, broken down by sending account below.', screens: [`${co}/statistics`], desktop: true, half: true },
              { title: 'Import without guesswork.', text: 'Column matching with a data preview and the state of each column: matched, skipped, unmatched.', screens: [`${co}/import`], desktop: true },
            ],
          },
          {
            type: 'text',
            divider: true,
            label: 'Design system as the foundation.',
            text: ['After the app and the landing page, I brought everything into one system: colour scales, typography, buttons, fields and controls. New screens were built from ready-made elements, and the product looked consistent from the login page to the landing page.'],
          },
          { type: 'image', image: `${co}/design-system` },
          {
            type: 'effect',
            divider: true,
            label: 'Outcome',
            text: 'From zero to a complete product. App, landing page, design system.',
            stats: [
              { value: '60+', label: 'app screens, including empty and error states' },
              { value: '3', label: 'parts of the product: app, landing page, design system' },
              { value: '84', label: 'components and variants' },
              { value: '2', label: 'sending types: transactional (SMTP, API) and marketing' },
            ],
          },
          { type: 'image', image: `${co}/landing` },
        ],
      },
    },
  },
  {
    slug: 'aurora-now',
    cover: 'projects/aurora-now/1',
    url: 'https://dgrochowicki.github.io/Aurora/',
    name: 'Aurora Now',
    content: {
      pl: {
        label: 'Projekt własny · Mobile web',
        title: 'Aurora Now. Czy dziś warto wyjść zobaczyć zorzę?',
        summary: 'Aplikacja, która łączy aktywność zorzy, zachmurzenie i jasność nieba w jedną odpowiedź dla wybranego miejsca. Zaprojektowałem ją i zbudowałem sam, z pomocą Claude Code.',
        meta: [
          { title: 'Rola', text: 'Projekt i front-end' },
          { title: 'Narzędzia', text: 'Figma, Claude Code' },
          { title: 'Typ', text: 'Projekt własny' },
          { title: 'Data', text: '2026' },
        ],
        blocks: [
          {
            type: 'text',
            label: 'Kontekst i background',
            lead: 'Projekt z własnej potrzeby.',
            text: ['Zorzę w Polsce widać rzadko i krótko. Żeby jej nie przegapić, sprawdzałem kilka źródeł naraz: model NOAA, indeks Kp, wiatr słoneczny, prognozę chmur i fazę Księżyca. Żadna aplikacja nie odpowiadała prosto na pytanie, które naprawdę zadaję: czy dziś, stąd, warto wyjść.'],
          },
          { type: 'screens', screens: [`${au}/home-high`, `${au}/tiles`, `${au}/sky`, `${au}/places`], scroll: true },
          {
            type: 'text',
            label: 'Problem',
            lead: 'Dane są, odpowiedzi nie ma.',
            text: ['Dane o pogodzie kosmicznej są publiczne, ale surowe: nanotesle, indeksy, mapy modeli. A zorza nad Norwegią nic nie znaczy, gdy nad głową są chmury albo świeci Księżyc w pełni. **Trzeba połączyć kilka źródeł i powiedzieć wprost, co z nich wynika.**'],
          },
          {
            type: 'items',
            joined: true,
            label: 'Wyzwania',
            items: [
              { title: 'Stare i brakujące dane', text: 'NOAA czasem nie odpowiada. Lepiej pokazać „Brak danych” i wiek pomiaru niż liczbę, która wygląda na aktualną.' },
              { title: 'Noc i jedna ręka', text: 'Aplikację sprawdza się na telefonie, w ciemności i na zimnie. Wszystko ważne musi być na pierwszym ekranie.' },
            ],
          },
          { type: 'statement', divider: true, label: 'Cel', text: 'Jedno zdanie zamiast pięciu wykresów: czy warto, kiedy i w którą stronę patrzeć.' },
          {
            type: 'text',
            divider: true,
            label: 'Jak liczę szansę',
            lead: 'Szansa = aktywność × ciemność × czyste niebo.',
            text: [
              '**Aktywność** pochodzi z modelu NOAA OVATION: najsilniejsza zorza w promieniu 1000 km, z wagą malejącą z odległością. Na kolejne godziny model płynnie przechodzi na prognozę Kp.',
              '**Ciemność** zależy od Słońca i Księżyca. Za dnia wynik to zawsze 0, pełną wagę daje dopiero noc astronomiczna (Słońce poniżej −18°), a wysoki Księżyc w pełni potrafi obciąć wynik o połowę.',
              '**Czyste niebo** liczę z trzech warstw chmur, i to nie nad głową, tylko na linii wzroku w stronę zorzy.',
              'Wynik to wskaźnik od 0 do 99%, a nie prawdopodobieństwo. Od 14% aplikacja opisuje zorzę jako widoczną przez aparat, od 48% gołym okiem.',
            ],
          },
          {
            type: 'decisions',
            divider: true,
            label: 'Kluczowe decyzje',
            text: 'Krótko: co zaprojektowałem i dlaczego.',
            items: [
              { title: 'Zdanie zamiast liczby.', text: 'Góra ekranu to jedno zdanie o aktywności i warunkach, z krótką prognozą pod spodem. Pod nim 12 najbliższych godzin, a niżej kafelki z danymi dla tych, którzy chcą wiedzieć więcej.', screens: [`${au}/home`, `${au}/home-high`] },
              { title: 'Kolor mówi, czy sprzyja.', text: 'Kafelki pokazują wartość, krótką ocenę i miniwykres w kolorze poziomu. Kolor wspiera opis, a nie go zastępuje.', screens: [`${au}/tiles`], half: true },
              { title: 'Mapa pokazuje samą aktywność.', text: 'Kolor mapy to model NOAA, bez chmur i Księżyca. Linijka pod legendą mówi, jaka jest szansa w wybranym miejscu i co ją obniża.', screens: [`${au}/map`], half: true },
              { title: 'Każdy pomiar wyjaśniony.', text: 'Panel szczegółów ma wykres z podglądem wartości pod palcem, skalę dopasowaną do danych i jedno zdanie o tym, co pomiar znaczy dla zorzy. Źródło i wiek danych zawsze w stopce.', screens: [`${au}/bz`, `${au}/magnetometer`, `${au}/wind`, `${au}/kp`, `${au}/clouds`, `${au}/sky`], scroll: true },
              { title: 'Miejsca jak karty.', text: 'Każde zapisane miejsce ma szansę teraz i zachmurzenie, a przy szansie od 10% zieloną poświatę.', screens: [`${au}/places`], half: true },
              { title: 'Samo wyszukiwanie.', text: 'Stuknięcie w pole chowa karty i zostawia tylko wyszukiwanie. Krzyżyk obok pola wraca do kart.', screens: [`${au}/search`], half: true },
            ],
          },
          {
            type: 'effect',
            divider: true,
            label: 'Efekt',
            text: 'Od pomysłu do działającej\naplikacji w miesiąc.',
            stats: [
              { value: '220', label: 'commitów od pierwszej wersji' },
              { value: '5 min', label: 'odświeżanie danych z NOAA i Open-Meteo' },
              { value: '402 px', label: 'bazowy ekran; działa też jako aplikacja z ekranu początkowego iPhone’a' },
              { value: '0', label: 'frameworków: statyczna aplikacja z testami modelu' },
            ],
          },
        ],
      },
      en: {
        label: 'Side project · Mobile web',
        title: 'Aurora Now. Is it worth going out to see the aurora tonight?',
        summary: 'An app that combines aurora activity, cloud cover and sky brightness into one answer for a chosen place. I designed and built it myself, with Claude Code.',
        meta: [
          { title: 'Role', text: 'Design and front-end' },
          { title: 'Tools', text: 'Figma, Claude Code' },
          { title: 'Type', text: 'Side project' },
          { title: 'Date', text: '2026' },
        ],
        blocks: [
          {
            type: 'text',
            label: 'Context and background',
            lead: 'Built out of my own need.',
            text: ['In Poland the aurora is rare and short. Not to miss it, I checked several sources at once: the NOAA model, the Kp index, solar wind, cloud forecasts and the Moon phase. No app answered the question I actually ask: is it worth going out tonight, from here.'],
          },
          { type: 'screens', screens: [`${au}/home-high`, `${au}/tiles`, `${au}/sky`, `${au}/places`], scroll: true },
          {
            type: 'text',
            label: 'Problem',
            lead: 'The data is there, the answer is not.',
            text: ['Space weather data is public but raw: nanoteslas, indices, model maps. And an aurora over Norway means nothing when there are clouds overhead or a full Moon. **You have to combine several sources and say plainly what follows from them.**'],
          },
          {
            type: 'items',
            joined: true,
            label: 'Challenges',
            items: [
              { title: 'Stale and missing data', text: 'NOAA sometimes does not respond. Better to show “No data” and the age of the reading than a number that looks current.' },
              { title: 'Night and one hand', text: 'People check it on a phone, in the dark and in the cold. Everything important has to be on the first screen.' },
            ],
          },
          { type: 'statement', divider: true, label: 'Goal', text: 'One sentence instead of five charts: is it worth it, when, and which way to look.' },
          {
            type: 'text',
            divider: true,
            label: 'How the chance is calculated',
            lead: 'Chance = activity × darkness × clear sky.',
            text: [
              '**Activity** comes from the NOAA OVATION model: the strongest aurora within 1,000 km, weighted down with distance. For later hours the model blends smoothly into the Kp forecast.',
              '**Darkness** depends on the Sun and the Moon. In daylight the score is always 0, full weight comes only with astronomical night (Sun below −18°), and a high full Moon can cut the score in half.',
              '**Clear sky** is calculated from three cloud layers, not overhead, but along the line of sight towards the aurora.',
              'The score is an indicator from 0 to 99%, not a probability. From 14% the app describes the aurora as visible to a camera, from 48% to the naked eye.',
            ],
          },
          {
            type: 'decisions',
            divider: true,
            label: 'Key decisions',
            text: 'In short: what I designed and why.',
            items: [
              { title: 'A sentence instead of a number.', text: 'The top of the screen is one sentence about activity and conditions, with a short outlook below. Then the next 12 hours, and further down tiles with data for those who want to know more.', screens: [`${au}/home`, `${au}/home-high`] },
              { title: 'Colour says whether it helps.', text: 'Tiles show the value, a short rating and a sparkline in the colour of the level. Colour supports the label rather than replacing it.', screens: [`${au}/tiles`], half: true },
              { title: 'The map shows activity only.', text: 'The map colour is the NOAA model, without clouds or the Moon. A line under the legend says what the chance is at the chosen place and what lowers it.', screens: [`${au}/map`], half: true },
              { title: 'Every reading explained.', text: 'The detail panel has a chart with the value under your finger, a scale fitted to the data and one sentence on what the reading means for the aurora. Source and data age always in the footer.', screens: [`${au}/bz`, `${au}/magnetometer`, `${au}/wind`, `${au}/kp`, `${au}/clouds`, `${au}/sky`], scroll: true },
              { title: 'Places as cards.', text: 'Each saved place shows the chance now and cloud cover, with a green glow when the chance is 10% or more.', screens: [`${au}/places`], half: true },
              { title: 'Search on its own.', text: 'Tapping the field hides the cards and leaves just the search. The cross next to the field brings the cards back.', screens: [`${au}/search`], half: true },
            ],
          },
          {
            type: 'effect',
            divider: true,
            label: 'Outcome',
            text: 'From an idea to a working\napp in a month.',
            stats: [
              { value: '220', label: 'commits since the first version' },
              { value: '5 min', label: 'data refresh from NOAA and Open-Meteo' },
              { value: '402 px', label: 'base screen; also works as an iPhone home screen app' },
              { value: '0', label: 'frameworks: a static app with model tests' },
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'sendria',
    cover: `${se}/light`,
    coverScreens: true,
    name: 'Sendria',
    content: {
      pl: {
        label: 'Narzędzie deweloperskie · Web',
        title: 'Sendria. Testowy serwer SMTP, z którego wygodnie się korzysta.',
        summary: 'Sendria łapie maile wysyłane przez aplikację w trakcie developmentu i pokazuje je w przeglądarce. Napisał ją backendowiec z naszego zespołu, a ja zaproponowałem, że zaprojektuję jej interfejs.',
        meta: [
          { title: 'Rola', text: 'UX/UI designer' },
          { title: 'Zespół', text: 'UX/UI designer, FE, BE' },
          { title: 'Klient', text: 'Omnicorp' },
          { title: 'Data', text: '2021' },
        ],
        blocks: [
          {
            type: 'text',
            label: 'Kontekst i background',
            lead: 'Narzędzie, którego zespół używał codziennie.',
            text: ['Sendria (wcześniej MailTrap) to open source’owy serwer SMTP do testów, napisany przez Marcina Sztolcmana. Aplikacja wysyła maile jak zwykle, ale zamiast do skrzynek trafiają one do Sendrii i można je obejrzeć w przeglądarce. W Omnicorp testowaliśmy na niej maile Coresendera ze środowisk testowych. Narzędzie działało dobrze, ale jego interfejs był surowy, więc zaproponowałem redesign.'],
          },
          {
            type: 'decisions',
            divider: true,
            label: 'Przed',
            text: 'Wersja z 2020 roku. Prawdziwe adresy w zrzutach zamieniłem na przykładowe.',
            items: [
              { title: 'Wszystko w jednej tabeli.', text: 'Odbiorca, nadawca koperty, nadawca, temat i data w pięciu kolumnach. Długie adresy zawijały się w dwie linie, a podgląd maila był doklejony pod listą.', screens: [`${se}/before-list`], desktop: true, half: true },
              { title: 'Źródło jako surowy tekst.', text: 'Nagłówki i treść w jednym bloku czcionki o stałej szerokości. Żeby znaleźć jeden nagłówek, trzeba było czytać całość.', screens: [`${se}/before-source`], desktop: true, half: true },
            ],
          },
          {
            type: 'text',
            divider: true,
            label: 'Problem',
            lead: 'Działało, ale trudno się z tego korzystało.',
            text: ['Lista i podgląd dzieliły jeden ekran w pionie, więc każdy z nich był za mały. **Żeby znaleźć mail i sprawdzić, jak wygląda, trzeba było przewijać dwa obszary naraz.**'],
          },
          {
            type: 'items',
            joined: true,
            label: 'Wyzwania',
            items: [
              { title: 'Dane techniczne zostają', text: 'Nagłówki SMTP, nadawca koperty i źródło maila są dla developera najważniejsze. Nie można ich schować, trzeba je uporządkować.' },
              { title: 'Otwarte cały dzień', text: 'Narzędzie działa obok edytora przez cały dzień pracy, często w ciemnym motywie.' },
            ],
          },
          { type: 'statement', divider: true, label: 'Cel', text: 'Znaleźć mail i sprawdzić, jak wygląda, bez przewijania tabeli.' },
          {
            type: 'decisions',
            divider: true,
            label: 'Kluczowe decyzje',
            text: 'Te same dane i funkcje, nowy porządek.',
            items: [
              { title: 'Lista i podgląd obok siebie.', text: 'Po lewej lista: nadawca, odbiorca, temat i czas. Po prawej cały mail. Nieprzeczytane mają kropkę, wybrany ma tło. Szukanie, czyszczenie listy, pobieranie i usuwanie zostały tam, gdzie się ich szuka.', screens: [`${se}/light`], desktop: true },
              { title: 'Podgląd na trzech urządzeniach.', text: 'Nad podglądem HTML przełącznik: telefon, tablet, desktop. Responsywność maila widać bez wysyłania go na telefon.', screens: [`${se}/dark`], desktop: true },
              { title: 'Źródło, które da się czytać.', text: 'Zakładka Source koloruje nagłówki według grup: podstawowe, SMTP i MIME. Treść zostaje czarna.', screens: [`${se}/source-light`], desktop: true, half: true },
              { title: 'Ciemny motyw.', text: 'Pełna wersja ciemna, bo narzędzie jest otwarte obok edytora cały dzień.', screens: [`${se}/source-dark`], desktop: true, half: true },
            ],
          },
          {
            type: 'text',
            divider: true,
            label: 'Kolory i typografia',
            text: ['Inter w dwóch grubościach i pięciu rozmiarach. Turkus jako kolor akcji i zaznaczenia, fiolet i złoto do rozróżniania grup nagłówków w źródle, skala szarości na tekst i tła.'],
          },
          { type: 'image', image: `${se}/design-system` },
          {
            type: 'text',
            divider: true,
            label: 'Status',
            lead: 'Projekt nie został wdrożony.',
            text: ['Projekt powstał w maju 2021 roku i nie wyszedł poza fazę designu.'],
          },
        ],
      },
      en: {
        label: 'Developer tool · Web',
        title: 'Sendria. A test SMTP server that is easy to use.',
        summary: 'Sendria catches emails sent by an app during development and shows them in the browser. A backend developer on our team wrote it, and I offered to design its interface.',
        meta: [
          { title: 'Role', text: 'UX/UI designer' },
          { title: 'Team', text: 'UX/UI designer, FE, BE' },
          { title: 'Client', text: 'Omnicorp' },
          { title: 'Date', text: '2021' },
        ],
        blocks: [
          {
            type: 'text',
            label: 'Context and background',
            lead: 'A tool the team used every day.',
            text: ['Sendria (formerly MailTrap) is an open source SMTP server for testing, written by Marcin Sztolcman. The app sends emails as usual, but instead of reaching inboxes they land in Sendria and can be viewed in the browser. At Omnicorp we used it to test Coresender emails from test environments. The tool worked well, but its interface was bare, so I proposed a redesign.'],
          },
          {
            type: 'decisions',
            divider: true,
            label: 'Before',
            text: 'The 2020 version. Real addresses in the screenshots are replaced with examples.',
            items: [
              { title: 'Everything in one table.', text: 'Recipient, envelope sender, sender, subject and date in five columns. Long addresses wrapped onto two lines, and the email preview was attached below the list.', screens: [`${se}/before-list`], desktop: true, half: true },
              { title: 'Source as raw text.', text: 'Headers and body in one block of monospace text. To find one header you had to read the whole thing.', screens: [`${se}/before-source`], desktop: true, half: true },
            ],
          },
          {
            type: 'text',
            divider: true,
            label: 'Problem',
            lead: 'It worked, but it was hard to use.',
            text: ['The list and the preview shared one screen vertically, so each was too small. **To find an email and check how it looks, you had to scroll two areas at once.**'],
          },
          {
            type: 'items',
            joined: true,
            label: 'Challenges',
            items: [
              { title: 'Technical data stays', text: 'SMTP headers, the envelope sender and the email source matter most to a developer. They cannot be hidden, only put in order.' },
              { title: 'Open all day', text: 'The tool runs next to the code editor all day, often in a dark theme.' },
            ],
          },
          { type: 'statement', divider: true, label: 'Goal', text: 'Find an email and check how it looks, without scrolling a table.' },
          {
            type: 'decisions',
            divider: true,
            label: 'Key decisions',
            text: 'The same data and features, in a new order.',
            items: [
              { title: 'List and preview side by side.', text: 'The list on the left: sender, recipient, subject and time. The whole email on the right. Unread emails have a dot, the selected one has a background. Search, clearing the list, download and delete stayed where people look for them.', screens: [`${se}/light`], desktop: true },
              { title: 'Preview on three devices.', text: 'A switcher above the HTML preview: phone, tablet, desktop. You can see how the email responds without sending it to your phone.', screens: [`${se}/dark`], desktop: true },
              { title: 'A source you can read.', text: 'The Source tab colours headers by group: basic, SMTP and MIME. The body stays black.', screens: [`${se}/source-light`], desktop: true, half: true },
              { title: 'Dark theme.', text: 'A full dark version, because the tool is open next to the editor all day.', screens: [`${se}/source-dark`], desktop: true, half: true },
            ],
          },
          {
            type: 'text',
            divider: true,
            label: 'Colour and type',
            text: ['Inter in two weights and five sizes. Teal for actions and selection, purple and gold to tell header groups apart in the source, a grey scale for text and backgrounds.'],
          },
          { type: 'image', image: `${se}/design-system` },
          {
            type: 'text',
            divider: true,
            label: 'Status',
            lead: 'The design was not built.',
            text: ['The design was made in May 2021 and never went beyond the design phase.'],
          },
        ],
      },
    },
  },
];

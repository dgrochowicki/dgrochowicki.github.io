import type { L10n } from '../lib/i18n';

export const intro: L10n<{ hero: string; lead: string; bio: string[] }> = {
  pl: {
    hero: 'Projektuję złożone produkty, by były proste w\u00A0użyciu.',
    lead: 'Łączę potrzeby użytkowników z tym, co da się realnie zbudować, od pierwszego researchu po gotowy interfejs.',
    bio: [
      'Jestem Product Designerem z wieloletnim doświadczeniem w projektowaniu interfejsów webowych i mobilnych, w tym dla platform płatniczych i tradingowych. Buduję i rozwijam design systemy, projektuję złożone interfejsy i architekturę informacji. Decyzje projektowe opieram na badaniach UX i analityce, ściśle współpracując z PM-ami i developerami w Scrumie.',
      'Ponad 5 lat pracowałem jako Product Designer w Tidio, w czterech zespołach: od chatbotów (Flows), przez analitykę i inbox, po Lyro, agenta AI do obsługi klienta, którego projektowałem od pierwszej wersji. Zaprojektowałem też asystentów AI: Copilota i AI Panel Agent. Łączyłem projektowanie UX/UI z badaniami i analizą danych, a do tego koordynowałem prace nad design systemem.',
      'Zaczynałem od grafiki i animacji do gier na palmtopy i telefony komórkowe, potem zająłem się brandingiem oraz projektowaniem stron i aplikacji. Projektowałem produkty SaaS i platformy fintech, a od 2017 roku prowadzę własne studio Deque (UI/UX i branding).',
      'Z wykształcenia jestem informatykiem, więc projektuję w realnych ograniczeniach technicznych i dobrze współpracuję z developerami.',
    ],
  },
  en: {
    hero: "I design complex products so they're simple to\u00A0use.",
    lead: 'I connect what users need with what can realistically be built, from early research to the shipped interface.',
    bio: [
      "I'm a Product Designer with many years of experience designing web and mobile interfaces, including payment and trading platforms. I build and evolve design systems, and design complex interfaces and information architecture. I base design decisions on UX research and analytics, working closely with PMs and developers in Scrum.",
      'I spent over 5 years as a Product Designer at Tidio, across four teams: from chatbots (Flows), through analytics and the inbox, to Lyro, an AI customer service agent I designed from its very first version. I also designed AI assistants: Copilot and AI Panel Agent. I combined UX/UI design with research and data analysis, and also coordinated work on the design system.',
      "I started out creating graphics and animation for games on PDAs and mobile phones, then moved into branding and web and app design. I've designed SaaS products and fintech platforms, and since 2017 I've run my own studio, Deque (UI/UX and branding).",
      'I have a degree in computer science, so I design within real technical constraints and work well with developers.',
    ],
  },
};

/** Obszary na stronie głównej (pod hero): nazwa + krótki opis */
export const focusAreas: L10n<{ name: string; text: string }[]> = {
  pl: [
    { name: 'Agenci AI', text: 'Zaufanie i kontrola' },
    { name: 'SaaS', text: 'Złożona konfiguracja' },
    { name: 'Obsługa klienta', text: 'Wiele kanałów' },
    { name: 'Fintech', text: 'Dane i decyzje' },
    { name: 'Design systems', text: 'Spójność przy skalowaniu' },
  ],
  en: [
    { name: 'AI agents', text: 'Trust and human control' },
    { name: 'SaaS', text: 'Complex configuration' },
    { name: 'Customer service', text: 'Multiple channels' },
    { name: 'Fintech', text: 'Data and decisions' },
    { name: 'Design systems', text: 'Consistency at scale' },
  ],
};

/** Statystyki (używa ich strona Portfolio). short: krótsza wartość na telefon (opcjonalna) */
export const stats: L10n<{ value: string; short?: string; label: string }[]> = {
  pl: [
    { value: '20+ lat', label: 'w projektowaniu interfejsów i grafiki' },
    { value: '5+ lat', label: 'jako Product Designer w Tidio, 4 zespoły' },
    { value: '3+ lata', label: 'przy Lyro i produktach AI, od pierwszej wersji' },
    { value: 'mgr inż.', label: 'informatyki, więc rozumiem, jak działa to, co projektuję' },
  ],
  en: [
    { value: '20+ yrs', label: 'in interface and graphic design' },
    { value: '5+ yrs', label: 'as a Product Designer at Tidio, 4 teams' },
    { value: '3+ yrs', label: 'on Lyro and AI products, from v1' },
    { value: 'MSc Eng.', label: 'in Computer Science, so I know how what I design is built' },
  ],
};

export const principles: L10n<{ label: string; title: string; text: string }[]> = {
  pl: [
    { label: 'Model', title: 'Zaczynam od modelu, nie od ekranu', text: 'Większość problemów z interfejsem bierze się z tego, że produkt jest zbudowany inaczej, niż rozumie go użytkownik. Zanim zajmę się ekranami, sprawdzam, gdzie te dwa modele się rozjeżdżają.' },
    { label: 'Dane', title: 'Decyzje opieram na danych', text: 'Zanim coś zmienię, sprawdzam, jak produkt jest naprawdę używany. Ustalam też, po czym poznamy, że zmiana zadziałała, i wracam do decyzji, gdy dane mówią coś innego.' },
    { label: 'Decyzje', title: 'Prymitywy zamiast łatek', text: 'Każda nowa funkcja to koszt utrzymania i kolejna rzecz do zrozumienia. Szukam rozwiązań, które zadziałają w wielu miejscach, zamiast dokładać osobny mechanizm do każdego przypadku.' },
    { label: 'Prototyp', title: 'Prototyp rozstrzyga, nie specyfikacja', text: 'Dyskusje o pomysłach kończą się najszybciej, gdy można w coś kliknąć. Prototypuję wcześnie i testuję z użytkownikami i zespołem, zanim decyzja trafi do developmentu.' },
    { label: 'Zespół', title: 'Projektuję z developerami', text: 'Rozumiem, jak to działa pod spodem, więc o ograniczeniach rozmawiamy na starcie, a nie przy wdrożeniu. Czasem najlepszy projekt to ten, który korzysta z tego, co już jest.' },
    { label: 'AI', title: 'AI przyspiesza każdy etap', text: 'Korzystam z narzędzi AI od analizy researchu, przez prototypy w kodzie, po porządkowanie design systemu. Szybciej dochodzę do decyzji, a więcej czasu zostaje na to, czego AI za mnie nie zrobi.' },
  ],
  en: [
    { label: 'Model', title: 'I start with the model, not the screen', text: 'Most interface problems come from a product being built differently from how users understand it. Before I touch the screens, I look for where those two models diverge.' },
    { label: 'Data', title: 'I base decisions on data', text: 'Before I change anything, I check how the product is actually used. I also define how we\'ll know the change worked, and I revisit the decision when the data says otherwise.' },
    { label: 'Decisions', title: 'Primitives, not patches', text: 'Every new feature adds maintenance cost and one more thing to understand. I look for solutions that work in many places instead of adding a separate mechanism for every case.' },
    { label: 'Prototype', title: 'Prototypes settle it, not specs', text: 'Debates about ideas end fastest when there\'s something to click. I prototype early and test with users and the team before a decision reaches development.' },
    { label: 'Team', title: 'I design with developers', text: 'I understand how things work under the hood, so we talk about constraints at the start, not during implementation. Sometimes the best design is the one that reuses what already exists.' },
    { label: 'AI', title: 'AI speeds up every stage', text: 'I use AI tools from research analysis, through prototypes in code, to keeping the design system in order. I reach decisions faster and keep more time for what AI can\'t do for me.' },
  ],
};

export type Job = { company: string; role: string; years: string; text?: string; bullets?: string[] };

export const experience: L10n<Job[]> = {
  pl: [
    {
      company: 'Tidio',
      role: 'Product Designer',
      years: '2021-2026',
      text: 'Platforma do obsługi klienta używana przez ponad 300 tys. firm.',
      bullets: [
        'Lyro AI Agent (2023-2026): konwersacyjny agent AI zaprojektowany od koncepcji do wdrożenia, czyli model agenta, architektura informacji, UI, badania UX, analityka i iteracje projektu',
        'Asystenci AI: Copilot i AI Panel Agent',
        'Knowledge: dodawanie i edycja wiedzy agenta oraz Suggestions, czyli pytania klientów bez odpowiedzi, które użytkownik może zamienić w nową wiedzę',
        'Behavior: Guidance, Procedures, Proactive roles i Handoff, czyli funkcje określające zachowanie agenta',
        'Playground i Channels: środowisko testowe agenta oraz jego dystrybucja na live chat, Messenger, Instagram, WhatsApp i e-mail',
        'Configure i Audiences: konfiguracja agenta oraz filtrowanie klientów w różnych częściach systemu',
        'Hub i onboarding: centrum zarządzania całym agentem oraz nowy onboarding ułatwiający konfigurację Lyro',
        'Analityka i prototypowanie: dashboardy w Amplitude obejmujące całe Lyro oraz interaktywne prototypy w Figmie, później rozwijane w kodzie z pomocą AI',
        'Wcześniej (2021-2023): Flows (wizualny edytor automatyzacji rozmów), integracja koszyka Shopify w Inboxie i analityka',
        'Design system: rozwój i utrzymanie w Figmie (komponenty, wzorce, zgodność z WCAG 2.1 AA), a następnie przeniesienie do Claude Design',
        'Praca w Scrumie: refinementy, planowanie sprintów i przekazywanie projektów do developmentu',
        'Wzajemne design review i wsparcie projektantów w zespole',
      ],
    },
    {
      company: 'Deque Dominik Grochowicki',
      role: 'Projektant UI/UX i grafik, właściciel',
      years: 'od 2017',
      text: 'UI/UX, branding, identyfikacja wizualna i materiały do druku. Klienci m.in.: inProjects, Werin, Teonite, Browar Rockmill, Browar Gryfus, Salvada, Alvesta, Enterprise Logistics, Bartosz Smyk (aplikacja mobilna Child Reward).',
    },
    {
      // Ta sama firma: Lemon Demon Sp. z o.o. zmieniła nazwę na Omnicorp, więc jeden ciągły okres
      company: 'Lemon Demon Sp. z o.o., Omnicorp',
      role: 'Product Designer, Graphic Designer, UI/UX Designer',
      years: '2012-2021',
      bullets: [
        'Coresender: kompletny panel użytkownika (UI/UX), landing page oraz design system platformy do wysyłki e-maili przez SMTP i API',
        'Interfejsy platform płatniczych, tradingowych i loterii online oraz portfela kryptowalutowego (web i mobile)',
        'Strony internetowe, landing pages, materiały marketingowe i do druku',
      ],
    },
    {
      company: 'Deepline s.c.',
      role: 'Graphic Designer, UI/UX Designer',
      years: '2009-2012',
      text: 'Strony internetowe, identyfikacje wizualne, materiały marketingowe i do druku, grafika do gier mobilnych.',
    },
    {
      company: 'Gameleons, Cubenz New Media, InterActive Vision, Mind Beacon',
      role: 'Game Graphic Artist / UI Designer',
      years: '2001-2009',
      text: 'Grafika, animacje i interfejsy do gier na urządzenia mobilne.',
    },
  ],
  en: [
    {
      company: 'Tidio',
      role: 'Product Designer',
      years: '2021-2026',
      text: 'Customer service platform used by more than 300,000 businesses.',
      bullets: [
        'Lyro AI Agent (2023-2026): a conversational AI agent designed from concept to launch, including the agent model, information architecture, UI, UX research, analytics and design iterations',
        'AI assistants: Copilot and AI Panel Agent',
        'Knowledge: adding and editing the agent’s knowledge, plus Suggestions: unanswered customer questions that users can turn into new knowledge',
        'Behavior: Guidance, Procedures, Proactive roles and Handoff, the features that define how the agent behaves',
        'Playground and Channels: the agent’s testing environment and its distribution across live chat, Messenger, Instagram, WhatsApp and email',
        'Configure and Audiences: agent configuration and customer filtering across different parts of the system',
        'Hub and onboarding: a central place to manage the whole agent, and a new onboarding that makes setting up Lyro easier',
        'Analytics and prototyping: Amplitude dashboards covering all of Lyro, and interactive Figma prototypes later developed in code with the help of AI',
        'Earlier (2021-2023): Flows (a visual editor for conversation automation), the Shopify cart integration in the Inbox, and analytics',
        'Design system: development and maintenance in Figma (components, patterns, WCAG 2.1 AA compliance), later migrated to Claude Design',
        'Working in Scrum: refinements, sprint planning and handing designs off to development',
        'Peer design reviews and supporting other designers on the team',
      ],
    },
    {
      company: 'Deque Dominik Grochowicki',
      role: 'UI/UX & Graphic Designer, owner',
      years: 'since 2017',
      text: 'UI/UX, branding, visual identity and print. Clients include inProjects, Werin, Teonite, Rockmill Brewery, Gryfus Brewery, Salvada, Alvesta, Enterprise Logistics and Bartosz Smyk (Child Reward mobile app).',
    },
    {
      company: 'Lemon Demon Sp. z o.o., Omnicorp',
      role: 'Product Designer, Graphic Designer, UI/UX Designer',
      years: '2012-2021',
      bullets: [
        'Coresender: complete user dashboard (UI/UX), landing page and design system for a platform that sends emails via SMTP and API',
        'Interfaces for payment, trading and online lottery platforms, and a cryptocurrency wallet (web and mobile)',
        'Websites, landing pages, marketing and print materials',
      ],
    },
    {
      company: 'Deepline s.c.',
      role: 'Graphic Designer, UI/UX Designer',
      years: '2009-2012',
      text: 'Websites, visual identities, marketing and print materials, graphics for mobile games.',
    },
    {
      company: 'Gameleons, Cubenz New Media, InterActive Vision, Mind Beacon',
      role: 'Game Graphic Artist / UI Designer',
      years: '2001-2009',
      text: 'Graphics, animation and interfaces for mobile games.',
    },
  ],
};

export const skills: L10n<{ title: string; items: string[]; pills?: boolean }[]> = {
  pl: [
    {
      title: 'Produkt',
      items: ['architektura informacji', 'user flows', 'projektowanie produktów AI (agenci, asystenci)', 'projektowanie zachowania i rozmów agenta AI', 'złożone konfiguracje B2B / SaaS', 'onboarding i aktywacja', 'prototypowanie w Figmie i w kodzie z pomocą AI', 'design systems', 'mikrointerakcje', 'aplikacje mobilne iOS/Android', 'aplikacje desktopowe', 'responsywne strony (RWD)', 'branding, identyfikacja wizualna', 'projekty do druku'],
    },
    {
      title: 'Badania i współpraca',
      items: ['testy użyteczności', 'analiza rozmów i zgłoszeń supportu', 'analiza potrzeb użytkowników', 'hipotezy i product discovery', 'analityka produktowa i metryki sukcesu', 'Scrum / Agile', 'współpraca z PM i developerami', 'design review i dzielenie się wiedzą', 'przekazywanie projektów do developmentu'],
    },
    {
      title: 'Narzędzia',
      pills: true,
      items: ['Figma', 'Claude', 'Claude Code', 'Claude Design', 'ChatGPT', 'v0', 'HTML/CSS', 'Photoshop', 'Illustrator', 'InDesign', 'Amplitude', 'HotJar', 'Jira'],
    },
  ],
  en: [
    {
      title: 'Product',
      items: ['information architecture', 'user flows', 'AI product design (agents, assistants)', 'AI agent behavior and conversation design', 'complex B2B / SaaS configuration', 'onboarding and activation', 'prototyping in Figma and in code with AI', 'design systems', 'microinteractions', 'iOS/Android mobile apps', 'desktop apps', 'responsive websites (RWD)', 'branding, visual identity', 'print design'],
    },
    {
      title: 'Research and collaboration',
      items: ['usability testing', 'analysis of conversations and support tickets', 'user needs analysis', 'hypotheses and product discovery', 'product analytics and success metrics', 'Scrum / Agile', 'collaboration with PMs and developers', 'design reviews and knowledge sharing', 'design handoff to development'],
    },
    {
      title: 'Tools',
      pills: true,
      items: ['Figma', 'Claude', 'Claude Code', 'Claude Design', 'ChatGPT', 'v0', 'HTML/CSS', 'Photoshop', 'Illustrator', 'InDesign', 'Amplitude', 'HotJar', 'Jira'],
    },
  ],
};

type Entry = { title: string; sub: string; years: string };

export const education: L10n<Entry[]> = {
  pl: [
    {
      title: 'Politechnika Szczecińska, Wydział Informatyki',
      sub: 'Magister inżynier informatyki, specjalizacja: techniki multimedialne',
      years: '1998-2003',
    },
    { title: 'Sztuka projektowania', sub: 'Kurs designu pod patronatem Karola Śliwki, I edycja, Gdańsk', years: '2018-2019' },
  ],
  en: [
    {
      title: 'Szczecin University of Technology, Faculty of Computer Science',
      sub: "Master of Science in Engineering, Computer Science, specialisation: multimedia technologies",
      years: '1998-2003',
    },
    { title: 'Sztuka projektowania (The Art of Design)', sub: 'Design course under Karol Śliwka, 1st edition, Gdańsk', years: '2018-2019' },
  ],
};

export const awards: L10n<Entry[]> = {
  pl: [
    { title: '1. miejsce: „Golden Pixel”, etykieta dla Browaru Rockmill', sub: 'ART of PACKAGING 2020 PROFESSIONAL', years: '2020' },
    { title: '3. miejsce: DemonBrew, etykieta piwa kraftowego', sub: 'I konkurs domowych etykiet piwnych', years: '2013' },
  ],
  en: [
    { title: '1st place: “Golden Pixel”, label for Rockmill Brewery', sub: 'ART of PACKAGING 2020 PROFESSIONAL', years: '2020' },
    { title: '3rd place: DemonBrew, craft beer label', sub: '1st Homebrew Beer Label Contest', years: '2013' },
  ],
};

export const volunteering: L10n<string[]> = {
  pl: [
    'World Usability Day Szczecin 2020: branding, identyfikacja',
    'NASA Space Apps Challenge Szczecin: branding, identyfikacja',
    'Mentoring na Startup Weekend Szczecin',
    'Rowerowy Szczecin',
    'Idee przez miasto',
  ],
  en: [
    'World Usability Day Szczecin 2020: branding, visual identity',
    'NASA Space Apps Challenge Szczecin: branding, visual identity',
    'Mentoring at Startup Weekend Szczecin',
    'Rowerowy Szczecin (cycling advocacy)',
    'Idee przez miasto (urban initiatives)',
  ],
};

export const languages: L10n<string[]> = {
  pl: ['Polski: ojczysty', 'Angielski: B1'],
  en: ['Polish: native', 'English: B1'],
};

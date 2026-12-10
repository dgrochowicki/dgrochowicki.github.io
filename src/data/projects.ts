import type { L10n } from '../lib/i18n';

/**
 * Wcześniejsze projekty. Obrazy: wszystkie pliki z src/img/projects/<slug>/ (kolejność wg nazwy: 1, 2, 3...).
 * Opisy to szkic na podstawie zrzutów, popraw je, jeśli coś się nie zgadza.
 */
export type Category = 'product' | 'fintech' | 'web' | 'lab';
/** category 'lab' = Side projects (osobna sekcja). url = link zewnętrzny do działającej wersji (opcjonalny). */
export type Project = { slug: string; title: string; category: Category; url?: string; content: L10n<{ summary: string; text: string }>; story?: L10n<StoryBlock[]> };

/**
 * Dłuższy opis projektu (opcjonalny), np. PSR.fm. Bloki idą po kolei pod nagłówkiem strony projektu.
 * h2 = nowa sekcja, h3 = podsekcja, p = akapity, table = tabela 2 kolumny (pierwszy wiersz to nagłówek),
 * shots = zrzuty (src względem src/img/, bez rozszerzenia), phone = zrzuty z telefonu (trzy obok siebie).
 * Projekt ze `story` nie pokazuje pod spodem galerii z folderu; okładka na kafelku to nadal pierwszy plik w folderze.
 */
export type StoryBlock = { h2?: string; h3?: string; p?: string[]; table?: [string, string][]; shots?: { src: string; caption: string }[]; phone?: boolean };

export const categories: Record<Category, L10n> = {
  product: { pl: 'Produkty / SaaS', en: 'Products / SaaS' },
  fintech: { pl: 'Fintech / gaming', en: 'Fintech / gaming' },
  web: { pl: 'Strony www', en: 'Websites' },
  lab: { pl: 'Side project', en: 'Side project' },
};

export const projects: Project[] = [
  {
    slug: 'coresender',
    title: 'Coresender',
    category: 'product',
    content: {
      pl: {
        summary: 'Panel do wysyłki i monitorowania maili transakcyjnych i marketingowych.',
        text: 'Kompletny panel użytkownika (UI/UX) dla platformy do wysyłania i monitorowania wiadomości e-mail przez SMTP i API: statystyki dostarczalności, aktywność, subskrybenci, import, konta wysyłkowe. Do tego design system i landing page. Omnicorp, 2019-2021.',
      },
      en: {
        summary: 'A dashboard for sending and monitoring transactional and marketing email.',
        text: 'The complete user dashboard (UI/UX) for a platform that sends and monitors email via SMTP and API: deliverability stats, activity, subscribers, imports, sending accounts. Plus the design system and landing page. Omnicorp, 2019-2021.',
      },
    },
  },
  {
    slug: 'sendria',
    title: 'Sendria',
    category: 'product',
    content: {
      pl: {
        summary: 'Fake SMTP dla zespołów deweloperskich.',
        text: 'Usługa do testowania, podglądu i udostępniania maili wysyłanych ze środowisk developerskich i stagingowych. Interfejs aplikacji w wersji jasnej i ciemnej, kolory i typografia.',
      },
      en: {
        summary: 'A fake SMTP service for development teams.',
        text: 'A service to test, view and share emails sent from development and staging environments. App UI in light and dark mode, colour and type system.',
      },
    },
  },
  {
    slug: 'isup',
    title: 'isup',
    category: 'product',
    content: {
      pl: {
        summary: 'Strona statusu usług.',
        text: 'Status page: dostępność API, aplikacji i serwerów SMTP, historia uptime, incydenty oraz czas dostarczenia wiadomości do skrzynek popularnych dostawców.',
      },
      en: {
        summary: 'A service status page.',
        text: 'A status page: API, web app and SMTP server availability, uptime history, incidents and time-to-inbox for popular mailbox providers.',
      },
    },
  },
  {
    slug: 'psr-fm',
    title: 'PSR.fm',
    category: 'lab',
    url: 'https://dgrochowicki.github.io/PulsarFM/',
    content: {
      pl: {
        summary: 'Radio, które gra pogodę kosmiczną i pulsary na żywo.',
        text: 'W kosmosie nie ma dźwięku, więc go robię. PSR.fm to radio, w którym stacjami są prawdziwe pulsary, a muzykę na żywo piszą pomiary wiatru słonecznego z NOAA, aktualizowane co minutę.',
      },
      en: {
        summary: 'A radio that plays space weather and pulsars live.',
        text: 'There is no sound in space, so I make it. PSR.fm is a radio where the stations are real pulsars and the music is written live by NOAA solar wind measurements, updated every minute.',
      },
    },
    story: {
      pl: [
        { h3: 'Pomysł: dane, których się słucha', p: [
          'Pogoda kosmiczna to liczby: prędkość wiatru, gęstość, pole magnetyczne, rozbłyski. W Aurora Now pokazuję je jako wykresy. Tu pytanie brzmi inaczej: co, jeśli te same dane można usłyszeć, a nie odczytać?',
          'Pulsary dają rytm za darmo. To gwiazdy neutronowe, które błyskają z zegarową dokładnością, więc każdy ma własne tempo. B0329+54 błyska 84 razy na minutę, czyli gra 84 BPM.',
        ] },
        { h3: 'Moja rola', p: ['Projekt od pomysłu do wdrożenia: koncepcja, model danych do dźwięku, interfejs na komputer i telefon, identyfikacja. Buduję go po godzinach z pomocą AI, bez kroku budowania, na GitHub Pages.'] },

        { h2: 'Decyzje' },
        { h3: 'Jedna dana, jedna rola', p: ['Każde źródło danych dostaje jedną wyraźną rolę w muzyce. Inaczej powstaje szum, w którym nie da się usłyszeć zmiany.'], table: [
          ['Dana', 'Co robi w muzyce'],
          ['Prędkość wiatru', 'pisze melodię: ostatnie 16 minut to 16 nut'],
          ['Gęstość', 'decyduje, ile się dzieje: od 4 do 10 nut w takcie'],
          ['Pole Bz', 'przyciemnia skalę; skręt na południe to drop'],
          ['Indeks Kp', 'dokłada wysoką poświatę przy burzy'],
          ['Rozbłysk', 'uderza jak w zwiastunie filmu'],
        ] },
        { h3: 'Każdy pulsar to inna stacja', p: ['Pulsar wyznacza tempo i gatunek: jeden błysk to jedno uderzenie. Wolne pulsary grają house, dub, trip-hop czy ambient. Szybkie, jak Vela czy Krab, są tonem, a nie rytmem, więc dostają muzykę eksperymentalną strojoną od ich własnej częstotliwości. Na mapie jest 18 stacji.'] },
        { h3: 'Wybór z nieba, nie z listy', p: ['Stacji nie wybiera się z listy. Stoisz w środku kuli nieba i szukasz pulsarów między prawdziwymi gwiazdami. Każdy miga w swoim prawdziwym rytmie. Auto gra pulsar najwyżej nad tobą, Shuffle zmienia stację co 3 minuty.'] },
        { h3: 'Tylko prawdziwe dane', p: ['Słuchacz niczego nie wywołuje sam. Nie ma przycisku „zrób rozbłysk”. Gdy NOAA milknie, aplikacja gra prawdziwy zapis pomiarów z 18 października i sama wraca do Live.'] },
        { h3: 'Dźwięk jak w prawdziwym radiu', p: ['Muzyka to reguły, nie model AI. Każdą stację mierzę w chmurze i wyrównuję do −14 LUFS, jak Spotify i YouTube. Przełączanie stacji nie wymaga ściszania.'] },

        { h2: 'Komputer i telefon', p: ['Komputer i telefon to ten sam produkt w dwóch układach: mapa i obraz są równorzędne, odtwarzacz zawsze na dole.'] },
        { h3: 'Komputer', p: ['Odtwarzacz na całą szerokość, podzielony na strefy jak w aplikacjach muzycznych: co gra, sterowanie, widmo dźwięku, dane na żywo. Panel danych z prawej pokazuje, jak wiatr słoneczny zamienia się w nuty, krok po kroku.'], shots: [
          { src: 'projects/psr-fm/desk/1-map', caption: 'Stacje to prawdziwe pulsary na niebie. Każdy miga w swoim rytmie.' },
          { src: 'projects/psr-fm/desk/2-data', caption: 'Wiatr z ostatnich 16 minut to 16 nut melodii. Żółte kroki grają teraz.' },
          { src: 'projects/psr-fm/desk/3-card', caption: 'Tempo to błyski na minutę. Karta mówi, skąd wzięła się każda liczba.' },
        ] },
        { h3: 'Telefon', p: ['Na telefonie stoisz w środku kuli nieba i obracasz ją palcem. Wszystkie przyciski są nisko, pod kciukiem. Muzyka gra dalej po zablokowaniu ekranu, z okładką w kolorach pulsara.'], phone: true, shots: [
          { src: 'projects/psr-fm/mob/1-map', caption: 'Niebo od środka: palec obraca, dwa palce przybliżają.' },
          { src: 'projects/psr-fm/mob/2-np', caption: 'Pełny ekran o pulsarze: jak gra, fakty, sterowanie pod kciukiem.' },
          { src: 'projects/psr-fm/mob/3-sun', caption: 'Droga wiatru od Słońca przez sondę L1 do Ziemi.' },
        ] },

        { h2: 'Wnioski' },
        { h3: 'Ucho jest surowszym testerem niż oko', p: ['Zły odcień na ekranie można przeoczyć, zły dźwięk słychać od razu. Każdą stację sprawdzam ze słuchu, a głośność i proporcje warstw mierzę, zamiast zgadywać.'] },
        { h3: 'Abstrakcja, z której widać, o co chodzi', p: ['Dosłowne Słońce i Ziemia były zbyt oczywiste. Obrazy reagują na te same dane co muzyka, ale nie ilustrują ich wprost: kolor mówi o polu magnetycznym, ruch o wietrze.'] },
        { h3: 'Prototyp rozstrzyga', p: ['Gatunki powstają pod osobnym adresem testowym i trafiają na mapę dopiero po odsłuchu. Kilka stacji odpadło po próbach, bo nie dawały spójnej całości.'] },
        { h3: 'Dalej', p: ['Kilkaset pulsarów z katalogu ATNF, nowe głosy z danych (promienie kosmiczne, przeloty ISS) i strumień audio na słabsze urządzenia.'] },
      ],
      en: [
        { h3: 'The idea: data you listen to', p: [
          'Space weather is numbers: wind speed, density, magnetic field, flares. In Aurora Now I show them as charts. Here the question is different: what if you could hear the same data instead of reading it?',
          'Pulsars give you rhythm for free. They are neutron stars that flash with clockwork precision, so each one has its own tempo. B0329+54 flashes 84 times a minute, so it plays at 84 BPM.',
        ] },
        { h3: 'My role', p: ['The whole project, from idea to release: concept, the data-to-sound model, desktop and mobile UI, identity. I build it after hours with AI, with no build step, on GitHub Pages.'] },

        { h2: 'Decisions' },
        { h3: 'One data source, one role', p: ['Every data source gets one clear role in the music. Otherwise you get noise in which you can’t hear anything change.'], table: [
          ['Data', 'What it does in the music'],
          ['Wind speed', 'writes the melody: the last 16 minutes are 16 notes'],
          ['Density', 'decides how much happens: 4 to 10 notes per bar'],
          ['Bz field', 'darkens the scale; a southward turn is the drop'],
          ['Kp index', 'adds a high shimmer during a storm'],
          ['Flare', 'hits like a movie trailer'],
        ] },
        { h3: 'Every pulsar is a different station', p: ['The pulsar sets the tempo and the genre: one flash is one beat. Slow pulsars play house, dub, trip-hop or ambient. Fast ones, like Vela or the Crab, are a tone rather than a rhythm, so they get experimental music tuned to their own frequency. There are 18 stations on the map.'] },
        { h3: 'Picked from the sky, not a list', p: ['You don’t choose a station from a list. You stand inside a sphere of sky and look for pulsars among real stars. Each one blinks at its real rate. Auto plays the pulsar highest above you, Shuffle changes the station every 3 minutes.'] },
        { h3: 'Only real data', p: ['The listener can’t trigger anything. There is no “make a flare” button. When NOAA goes quiet, the app plays a real recording of measurements from 18 October and returns to Live by itself.'] },
        { h3: 'Sound like real radio', p: ['The music is rules, not an AI model. I measure every station in the cloud and level it to −14 LUFS, like Spotify and YouTube. Switching stations never means reaching for the volume.'] },

        { h2: 'Desktop and mobile', p: ['Desktop and mobile are the same product in two layouts: the map and the visual are equal, the player always sits at the bottom.'] },
        { h3: 'Desktop', p: ['A full-width player split into zones like in music apps: what’s playing, controls, the sound spectrum, live data. The data panel on the right shows, step by step, how solar wind turns into notes.'], shots: [
          { src: 'projects/psr-fm/desk/1-map', caption: 'Stations are real pulsars in the sky. Each blinks at its own rate.' },
          { src: 'projects/psr-fm/desk/2-data', caption: 'Wind from the last 16 minutes is a 16-note melody. Yellow steps are playing now.' },
          { src: 'projects/psr-fm/desk/3-card', caption: 'Tempo is flashes per minute. The card says where every number comes from.' },
        ] },
        { h3: 'Mobile', p: ['On the phone you stand inside the sky sphere and turn it with your finger. All controls sit low, under your thumb. Music keeps playing on the lock screen, with cover art in the pulsar’s colours.'], phone: true, shots: [
          { src: 'projects/psr-fm/mob/1-map', caption: 'The sky from inside: drag to turn, pinch to zoom.' },
          { src: 'projects/psr-fm/mob/2-np', caption: 'A full screen about the pulsar: how it plays, facts, controls under the thumb.' },
          { src: 'projects/psr-fm/mob/3-sun', caption: 'The wind’s path from the Sun past the L1 probe to Earth.' },
        ] },

        { h2: 'What I learned' },
        { h3: 'The ear is a stricter tester than the eye', p: ['You can miss a wrong shade on screen, but you hear a wrong sound at once. I check every station by ear, and I measure loudness and layer balance instead of guessing.'] },
        { h3: 'Abstract, but you can tell what it is', p: ['A literal Sun and Earth were too obvious. The visuals react to the same data as the music but don’t illustrate it directly: colour speaks for the magnetic field, motion for the wind.'] },
        { h3: 'The prototype decides', p: ['Genres are built at a separate test address and reach the map only after a listen. Several stations were dropped after trials because they didn’t add up to a coherent whole.'] },
        { h3: 'Next', p: ['Hundreds of pulsars from the ATNF catalogue, new voices from data (cosmic rays, ISS passes) and an audio stream for weaker devices.'] },
      ],
    },
  },
  {
    slug: 'aurora-now',
    title: 'Aurora Now',
    category: 'lab',
    url: 'https://dgrochowicki.github.io/Aurora/',
    content: {
      pl: {
        summary: 'Aplikacja do prognozowania zorzy polarnej.',
        text: 'Projekt, który powstał z własnej potrzeby: aplikacja śledząca warunki do obserwacji zorzy z dowolnego miejsca na Ziemi: aktywność zorzy, magnetometr, indeks Kp, wiatr słoneczny, zachmurzenie i jasność nieba.',
      },
      en: {
        summary: 'An app for forecasting the northern lights.',
        text: 'A side project born out of a personal need: an app that tracks aurora viewing conditions from anywhere on Earth: aurora activity, magnetometer, Kp index, solar wind, cloud cover and sky brightness.',
      },
    },
  },
  {
    slug: 'cashflow',
    title: 'CashFlow',
    category: 'product',
    content: {
      pl: { summary: 'Prognozowanie i analiza przepływów pieniężnych firmy.', text: 'Landing page i widoki aplikacji do prognozowania i analizy cash flow online.' },
      en: { summary: 'Company cash flow forecasting and analysis.', text: 'Landing page and app views for forecasting and analysing cash flow online.' },
    },
  },
  {
    slug: 'child-reward',
    title: 'Child Reward',
    category: 'product',
    content: {
      pl: { summary: 'Aplikacja mobilna: zadania i nagrody dla dzieci.', text: 'Aplikacja dla rodzin: rodzic dodaje zadania, dziecko zbiera punkty i wymienia je na nagrody. Lekka, kolorowa stylistyka i ilustracje.' },
      en: { summary: 'A mobile app: tasks and rewards for kids.', text: 'An app for families: parents add tasks, kids collect points and exchange them for rewards. Light, colourful style with illustrations.' },
    },
  },
  {
    slug: 'trading',
    title: 'Trading platform',
    category: 'fintech',
    content: {
      pl: { summary: 'Platforma tradingowa: wykresy, zlecenia, konto, landing pages.', text: 'Interfejs platformy opcji binarnych i kryptowalut: wykres z panelem zlecenia, historia, konto użytkownika, logowanie oraz strony marketingowe. Lemon Demon.' },
      en: { summary: 'A trading platform: charts, orders, account, landing pages.', text: 'UI for a binary options and crypto trading platform: chart with order panel, history, user account, sign-in and marketing pages. Lemon Demon.' },
    },
  },
  {
    slug: 'cryptowallet',
    title: 'CryptoWallet',
    category: 'fintech',
    content: {
      pl: { summary: 'Mobilny portfel kryptowalut.', text: 'Saldo, wykresy kursów, historia transakcji, lista monet, logowanie, reset hasła i weryfikacja kodem.' },
      en: { summary: 'A mobile crypto wallet.', text: 'Balance, price charts, transaction history, coin list, sign-in, password reset and code verification.' },
    },
  },
  {
    slug: 'chainx',
    title: 'ChainX',
    category: 'fintech',
    content: {
      pl: { summary: 'Giełda kryptowalut.', text: 'Widok tradingowy z arkuszem zleceń i wykresem, ekran logowania i ustawienia konta.' },
      en: { summary: 'A cryptocurrency exchange.', text: 'Trading view with order book and chart, sign-in screen and account settings.' },
    },
  },
  {
    slug: 'coinfix',
    title: 'Coinfix',
    category: 'fintech',
    content: {
      pl: { summary: 'Bramka płatności kryptowalutowych.', text: 'Ścieżka płatności: kwota w BTC, adres i kod QR, licznik czasu, częściowa płatność, zwrot i potwierdzenie.' },
      en: { summary: 'A crypto payment gateway.', text: 'Payment flow: BTC amount, address and QR code, countdown, partial payment, refund and confirmation.' },
    },
  },
  {
    slug: 'lotto-planet',
    title: 'Lottery platform',
    category: 'fintech',
    content: {
      pl: { summary: 'Serwis loterii online.', text: 'Strona główna z ofertą loterii, panel użytkownika (bilety, zakupy, promocje) i zestaw elementów UI.' },
      en: { summary: 'An online lottery service.', text: 'Home page with lottery offers, user account (tickets, purchases, promotions) and a UI kit.' },
    },
  },
  {
    slug: 'lotto-fun',
    title: 'Lottery landing',
    category: 'fintech',
    content: {
      pl: { summary: 'Strona loterii online.', text: 'Strona marketingowa loterii online z wynikami losowań i programem lojalnościowym.' },
      en: { summary: 'An online lottery website.', text: 'Marketing website for an online lottery with draw results and a loyalty programme.' },
    },
  },
  {
    slug: 'news-portal',
    title: 'News portal',
    category: 'web',
    content: {
      pl: { summary: 'Portal informacyjny.', text: 'Strona główna i układ artykułów serwisu informacyjnego.' },
      en: { summary: 'A news website.', text: 'Home page and article layout for a news website.' },
    },
  },
  {
    slug: 'inprojects',
    title: 'inProjects',
    category: 'web',
    content: {
      pl: { summary: 'Strona firmy z branży telekomunikacyjnej.', text: 'Strona firmy budującej sieci telekomunikacyjne: oferta, realizacje, kariera, aktualności.' },
      en: { summary: 'A telecom company website.', text: 'Website for a telecom network construction company: services, projects, careers, news.' },
    },
  },
  {
    slug: 'salvada',
    title: 'Salvada',
    category: 'web',
    content: {
      pl: { summary: 'Strona dostawcy ogrodzeń tymczasowych.', text: 'Strona firmy oferującej sprzedaż, wynajem i montaż ogrodzeń tymczasowych.' },
      en: { summary: 'A temporary fencing supplier website.', text: 'Website for a company that sells, rents and installs temporary fencing.' },
    },
  },
  {
    slug: 'winosfera',
    title: 'Winosfera',
    category: 'web',
    content: {
      pl: { summary: 'Strona sklepu z winami.', text: 'Katalog win i karta produktu z opisem, regionem i parametrami.' },
      en: { summary: 'A wine shop website.', text: 'Wine catalogue and product page with description, region and details.' },
    },
  },
  {
    slug: 'invest-code',
    title: 'Invest Code',
    category: 'web',
    content: {
      pl: { summary: 'Wyszukiwarka doradców finansowych.', text: 'Serwis do znajdowania doradcy finansowego: wyszukiwarka, mapa, profile i oceny doradców.' },
      en: { summary: 'A financial advisor finder.', text: 'A service for finding a financial advisor: search, map, profiles and ratings.' },
    },
  },
  {
    slug: 'violet-earl',
    title: 'Violet Earl',
    category: 'web',
    content: {
      pl: { summary: 'Strona firmy zarządzającej aktywami.', text: 'Strona firmy asset management: oferta, strategie, wyniki.' },
      en: { summary: 'An asset management company website.', text: 'Website for an asset management firm: services, strategies, performance.' },
    },
  },
  {
    slug: 'wiszniewski',
    title: 'Kancelaria Wiszniewski',
    category: 'web',
    content: {
      pl: { summary: 'Strona kancelarii radcy prawnego.', text: 'Strona kancelarii: specjalizacje, branże, zespół i kontakt.' },
      en: { summary: 'A law firm website.', text: 'Website for a legal counsel’s office: practice areas, industries, team and contact.' },
    },
  },
  {
    slug: 'klinika',
    title: 'Klinika urody',
    category: 'web',
    content: {
      pl: { summary: 'Strona kliniki medycyny estetycznej.', text: 'Oferta zabiegów dla kobiet i mężczyzn, lekarze, opinie pacjentów.' },
      en: { summary: 'An aesthetic medicine clinic website.', text: 'Treatments for women and men, doctors, patient testimonials.' },
    },
  },
];

import type { L10n } from '../lib/i18n';
import { hasImg } from '../lib/images';

/**
 * Archiwum gier na telefony (J2ME), strona /archiwum/ i /en/archive/.
 * Obrazy: src/img/games/<slug>/01.png, 02.png… w oryginalnej rozdzielczości (pokazywane bez wygładzania).
 * Kolejność: najciekawsze (najwięcej materiału) na górze; pierwszy rząd to wąska + szeroka karta (Viki z szeroką okładką).
 * screens = liczba plików. Na kartę idzie ekran z gry o numerze cover (domyślnie 01), a plik cover.jpg/png ma pierwszeństwo (nie trafia do karuzeli).
 * Pola client, year, genre, role, platform i text są opcjonalne: puste się nie pokazują (role i platform mają domyślne). Opis (text) można dopisać później.
 * Sprite’y: src/img/games/<slug>/sprites/01.png… (w naturalnym rozmiarze, wykrywane automatycznie). Kafelki (tilesety) zawsze na końcu.
 * Projekty interfejsu: src/img/games/<slug>/ui/01.jpg… (osobna grupa pod sprite’ami, wykrywane automatycznie).
 * Animacje: src/img/games/<slug>/anim/<file>.gif (przezroczyste, wycięte z arkuszy klatek), lista z podpisami w polu anims.
 * Efekty: src/img/games/<slug>/fx/<file>.gif, lista z podpisami w polu effects (jak anims).
 * Tła: src/img/games/<slug>/bg/01.png… (wykrywane automatycznie, pokazywane ×2).
 */
export type Game = {
  slug: string;
  title: string;
  client?: string;
  role?: L10n;      // domyślnie: grafik gier i UI
  platform?: string; // domyślnie: Java (J2ME)
  year?: string;
  genre?: L10n;
  text?: L10n;
  screens: number; /** Numer ekranu z gry na okładkę karty (zamiast ekranu tytułowego); plik cover.* ma pierwszeństwo */ cover?: number;
  anims?: { file: string; label: L10n }[];
  effects?: { file: string; label: L10n }[];
  /** ID filmu na YouTube (kanał Gameleons): pierwsza karta karuzeli z ikoną play otwiera film */
  video?: string;
  /** Numer ekranu jako tło karty filmu (domyślnie ostatni ekran) */
  poster?: number;
};

const g = (pl: string, en: string): L10n => ({ pl, en });
const racing = g('Wyścigi', 'Racing');
const platform = g('Platformówka', 'Platformer');
const sport = g('Sport', 'Sports');

export const games: Game[] = [
  { slug: '4x4-extreme-rally-world-tour', title: '4x4 Extreme Rally World Tour', client: 'Gameleons', year: '2008', genre: racing, screens: 10, cover: 10,
    anims: ['ATC', 'Archon', 'Couguar', 'Niccora', 'Watanable'].map((n) => ({ file: n.toLowerCase(), label: g(n, n) })),
    text: g(
      'Nowa odsłona 4x4 Extreme Rally, tym razem rajd dookoła świata. Trasy po szutrze i asfalcie z przejazdami kolejowymi, wyścigi nocą w świetle reflektorów, wybór i tuning samochodów oraz nitro.',
      'A new instalment of 4x4 Extreme Rally, this time a rally around the world. Gravel and tarmac tracks with railway crossings, night races lit by headlights, car selection and tuning, and nitro.',
    ) },
  { slug: 'viki-vans', video: '4Ummi3sc52Y', poster: 2, title: 'Viki Vans: Codename Prometheus', client: 'Gameleons', year: '2006', genre: g('Platformówka akcji', 'Action platformer'), screens: 5, cover: 2,
    text: g(
      'Viki Vans to gra akcji osadzona w świecie Xyber Mech. Wciel się w Viki Vans, wojowniczkę, która szuka prawdy i wolności. Poprowadź ją przez ruiny opuszczonego miasta i skomplikowany system podziemnych tuneli do tajnych archiwów Dominium. Przeniknij niezauważona do kompleksu i odkryj prawdę, która wstrząśnie cywilizacją. Spraw, by Dominium pożałowało, że cię skrzywdziło.',
      'Viki Vans is an action game set in the Xyber Mech World. Become Viki Vans, a warrior in search of truth and freedom. Guide her through the ruins of a deserted city and its complicated system of underground tunnels towards the secret archives of the Dominium. Infiltrate the complex unseen to find the truth which will shake civilization. Make the Dominium regret they ever wronged you.',
    ),
    anims: [
      { file: 'run', label: g('Bieg', 'Run') },
      { file: 'jump', label: g('Skok', 'Jump') },
      { file: 'climb', label: g('Wspinaczka', 'Climb') },
      { file: 'crawl', label: g('Czołganie', 'Crawl') },
      { file: 'shoot', label: g('Strzał', 'Shoot') },
      { file: 'shoot-crouch', label: g('Strzał z kucania', 'Crouch shot') },
      { file: 'throw', label: g('Rzut granatem', 'Grenade throw') },
      { file: 'throw-crouch', label: g('Rzut z kucania', 'Crouch throw') },
      { file: 'death', label: g('Śmierć', 'Death') },
      { file: 'soldier-shoot', label: g('Żołnierz, strzał', 'Soldier, shoot') },
      { file: 'soldier-crouch', label: g('Żołnierz, strzał z kucania', 'Soldier, crouch shot') },
      { file: 'soldier-death', label: g('Żołnierz, śmierć', 'Soldier, death') },
    ],
    effects: [
      { file: 'explosion', label: g('Wybuch', 'Explosion') },
    ] },
  { slug: 'mr-schizoo-2', title: 'Mr Schizoo 2', client: 'Gameleons', year: '2006', genre: platform, screens: 5, cover: 3,
    text: g(
      'Powrót Mr Schizoo. Tym razem pies wpada w łapy robota z Fur Fashion Company, firmy robiącej drogie dodatki ze skór rzadkich zwierząt, a futro Schizoo jest najdroższe w galaktyce. Schizoo sam wydostaje się z celi, ale jego przyjaciele też są w tarapatach i trzeba ich uwolnić. Dziewięć kolorowych poziomów w trzech różnych sceneriach.',
      'Mr Schizoo is back. This time he is caught by a robot from the Fur Fashion Company, a maker of expensive accessories from rare animals, and Schizoo’s fur is the most expensive in the galaxy. He gets out of his cell on his own, but his friends are in trouble too and need rescuing. Nine colourful levels across three different landscapes.',
    ),
    anims: [
      { file: 'run', label: g('Schizoo, bieg', 'Schizoo, run') },
      { file: 'jump', label: g('Schizoo, skok', 'Schizoo, jump') },
      { file: 'roll', label: g('Schizoo, kula', 'Schizoo, roll') },
      { file: 'shock', label: g('Schizoo, porażenie', 'Schizoo, shock') },
      { file: 'robot', label: g('Robot', 'Robot') },
      { file: 'robot-small', label: g('Mały robot', 'Small robot') },
      { file: 'robot-spikes', label: g('Latający robot', 'Flying robot') },
      { file: 'turret', label: g('Wieżyczka', 'Turret') },
      { file: 'mine', label: g('Mina', 'Mine') },
      { file: 'trampoline', label: g('Trampolina', 'Trampoline') },
      { file: 'cage', label: g('Uwolnienie przyjaciela', 'Freeing a friend') },
      { file: 'poof', label: g('Bonus', 'Pick-up') },
    ] },
  { slug: 'euro-football', video: 'YfzZGOH9fAQ', title: 'Euro Football', client: 'Gameleons', year: '2008', genre: sport, screens: 4, cover: 2,
    text: g(
      'Szybka piłka nożna widziana z góry. Zawodnicy mają pasek siły: wślizgi, podania, strzały i bieg z piłką go zużywają i zwiększają ryzyko kontuzji, a siła wraca, gdy zawodnik nie ma piłki. Formację można zmienić w przerwie, a mocno kontuzjowani i wyrzuceni z boiska już nie wracają, więc drużyna gra w osłabieniu do końca meczu. 16 drużyn, trzy tryby gry i mecze z innym graczem przez Bluetooth. Zawodnicy są składani z rąk i nóg, wymiennych głów i koszulki rysowanej jako prostokąt w kolorze drużyny, a nie rysowani osobno: telefony miały mało miejsca na grafikę, a chcieliśmy więcej różnych zawodników.',
      'Fast top-down football. Players have a stamina bar: slide tackles, passes, shots and running with the ball drain it and raise the risk of injury, and it recovers when the player is off the ball. The formation can be changed at the break, and badly injured or sent-off players don’t come back, so the team plays a man down until the final whistle. 16 teams, three game modes and matches against another player over Bluetooth. Players are assembled from arms and legs, interchangeable heads and a shirt drawn as a rectangle in the team colour, instead of drawn one by one: phones had little room for graphics, and we wanted more distinct players.',
    ),
    anims: [
      { file: 'run-front', label: g('Zawodnik, bieg', 'Player, run') },
      { file: 'heads', label: g('Zawodnicy, wymienne głowy', 'Players, interchangeable heads') },
      { file: 'run-side', label: g('Zawodnik, bieg w bok', 'Player, run sideways') },
      { file: 'run-diag-down', label: g('Zawodnik, bieg na ukos w dół', 'Player, run diagonally down') },
      { file: 'run-diag-up', label: g('Zawodnik, bieg na ukos w górę', 'Player, run diagonally up') },
      { file: 'kick', label: g('Zawodnik, strzał', 'Player, kick') },
      { file: 'slide', label: g('Zawodnik, wślizg i upadek', 'Player, slide and fall') },
      { file: 'throw-in', label: g('Zawodnik, wrzut z autu', 'Player, throw-in') },
      { file: 'celebrate', label: g('Zawodnik, cieszynka', 'Player, celebration') },
      { file: 'keeper-ready', label: g('Bramkarz, gotowość', 'Goalkeeper, ready') },
      { file: 'keeper-dive', label: g('Bramkarz, parada', 'Goalkeeper, dive') },
      { file: 'ball', label: g('Piłka', 'Ball') },
      { file: 'corner-flag', label: g('Chorągiewka rożna', 'Corner flag') },
    ] },
  { slug: 'red-bull-x-fighters', title: 'Red Bull X-Fighters', client: 'Gameleons', year: '2007', genre: sport, screens: 3, cover: 2,
    text: g(
      'Freestyle motocross na licencji zawodów Red Bull X-Fighters 2007, rozgrywanych na arenie Plaza de Toros de Las Ventas w Madrycie. Skoki z ramp i ewolucje w powietrzu przed pełnymi trybunami, bez szkody dla zdrowia i bez wstawania z kanapy.',
      'Freestyle motocross licensed from the Red Bull X-Fighters 2007 event, held at the Plaza de Toros de Las Ventas arena in Madrid. Ramp jumps and aerial tricks in front of packed stands, with no risk to your health and without leaving the couch.',
    ),
    anims: [
      { file: 'tricks', label: g('Zawodnik, triki', 'Rider, tricks') },
      { file: 'backflip', label: g('Backflip', 'Backflip') },
    ] },
  { slug: 'swords-of-fury', video: '-HH2DbRYXm0', poster: 3, title: 'Swords of Fury', client: 'Gameleons', year: '2006', genre: g('Hack and slash', 'Hack and slash'), screens: 4, cover: 3,
    text: g(
      'Mroczny hack and slash: pradawne zło budzi się po tysiącu lat snu. Do wyboru dwie postacie: Thardenis walczy mieczem, a Glapharoc rzuca czary z laski. 12 lokacji (cmentarze, lochy, zamki, świątynie), klucze do sekretnych bram, 25 rodzajów przeciwników z bossami, czary i kombosy w trzech stopniach mocy oraz tryb wspólnej gry przez Bluetooth. Postacie są składane z osobnych elementów, a nie rysowane klatka po klatce: telefony miały mało miejsca na grafikę, a chcieliśmy zmieścić jak najwięcej postaci.',
      'A dark hack and slash: an ancient evil wakes from a thousand-year sleep. Two playable characters: Thardenis fights with a sword, Glapharoc casts spells from a staff. 12 locations (cemeteries, dungeons, castles, temples), keys to secret gates, 25 enemy types including bosses, spells and combos with three power levels, and a Bluetooth co-op mode. Characters are assembled from separate parts instead of drawn frame by frame: phones had little room for graphics, and we wanted to fit in as many characters as possible.',
    ),
    anims: [
      { file: 'hero-attack', label: g('Thardenis, atak', 'Thardenis, attack') },
      { file: 'warlock-attack', label: g('Glapharoc, atak', 'Glapharoc, attack') },
      { file: 'orc-axe', label: g('Ork z toporem', 'Orc with an axe') },
      { file: 'orc-shaman', label: g('Ork szaman', 'Orc shaman') },
      { file: 'skeleton', label: g('Szkielet z mieczami', 'Skeleton with swords') },
      { file: 'skeleton-mage', label: g('Szkielet mag', 'Skeleton mage') },
      { file: 'minotaur', label: g('Minotaur z toporem', 'Minotaur with an axe') },
      { file: 'minotaur-mage', label: g('Minotaur mag', 'Minotaur mage') },
      { file: 'wraith', label: g('Upiór, czar', 'Wraith, spell') },
    ],
    effects: [
      { file: 'brazier', label: g('Koksownik', 'Brazier') },
      { file: 'fire', label: g('Ogień', 'Fire') },
      { file: 'fireball', label: g('Kula ognia', 'Fireball') },
      { file: 'flame', label: g('Płomień', 'Flame') },
      { file: 'bolt-blue', label: g('Lodowy pocisk', 'Ice bolt') },
      { file: 'bolt-green', label: g('Zielony pocisk', 'Green bolt') },
      { file: 'sparkle', label: g('Iskry', 'Sparkles') },
      { file: 'ring-magic', label: g('Krąg magii', 'Magic ring') },
      { file: 'ring-fire', label: g('Krąg ognia', 'Fire ring') },
    ] },
  { slug: 'bubu-2', title: 'Bubu 2: Power Pants', client: 'Gameleons', year: '2005', genre: platform, screens: 6, cover: 2,
    text: g(
      'Ciąg dalszy Bubu: The Great Escape. Wkrótce po ucieczce ze szpitala psychiatrycznego Bubu nie ma już pieniędzy. Przy drinku w galaktycznym barze z Mr Schizoo wpadają na pomysł: w legendarnych Power Pants, gaciach dających niezwykłą moc, Bubu wystartuje w Międzygalaktycznych Mistrzostwach Boksu o wysoką nagrodę. W grze przemierza dżunglę pełną kanibali, nosorożców, żab i mięsożernych rosiczek.',
      'The sequel to Bubu: The Great Escape. Soon after escaping from the psychiatric hospital, Bubu runs out of money. Over drinks in a galactic bar with Mr Schizoo, they come up with a plan: wearing the legendary Power Pants, which give their owner extreme powers, Bubu will fight in the Intergalactic Boxing Championship for a big cash prize. In the game he makes his way through a jungle full of cannibals, rhinos, frogs and carnivorous sundews.',
    ),
    anims: [
      { file: 'bubu-walk', label: g('Bubu, chód', 'Bubu, walk') },
      { file: 'bubu-shoot', label: g('Bubu, strzał', 'Bubu, shot') },
      { file: 'bubu-pants', label: g('Bubu, atak gaciami', 'Bubu, pants attack') },
      { file: 'cannibal-throw', label: g('Kanibal, rzut', 'Cannibal, throw') },
      { file: 'chief', label: g('Wódz kanibali', 'Cannibal chief') },
      { file: 'rhino-walk', label: g('Nosorożec, chód', 'Rhino, walk') },
      { file: 'rhino-charge', label: g('Nosorożec, szarża', 'Rhino, charge') },
      { file: 'frog', label: g('Żaba', 'Frog') },
      { file: 'plant-bite', label: g('Rosiczka, atak', 'Sundew, bite') },
      { file: 'plant-sleep', label: g('Rosiczka, sen', 'Sundew, sleep') },
      { file: 'dynamite', label: g('Bomba', 'Bomb') },
      { file: 'cloud', label: g('Chmura burzowa', 'Storm cloud') },
      { file: 'chest', label: g('Skrzynia', 'Chest') },
      { file: 'heart', label: g('Życie', 'Life') },
    ] },
  { slug: 'mr-schizoo', title: 'Mr Schizoo', client: 'Cubenz New Media', year: '2004', genre: platform, screens: 12, cover: 5,
    text: g(
      'Platformówka z pomarańczowym psem Mr Schizoo w roli głównej. Bohater biega, skacze i zwija się w kulę, przemierzając dżunglę, pomarańczowe skały i las o zachodzie słońca, a po drodze trafia na jeże, chodzące drzewa i inne dziwne stwory. Grę wyprodukowało Cubenz New Media na silniku GEM Sapphire, a całą grafikę zrobiłem ja.',
      'A platformer starring Mr Schizoo, an orange dog. He runs, jumps and curls into a ball through the jungle, orange rocks and a forest at sunset, meeting hedgehogs, walking trees and other odd creatures along the way. The game was produced by Cubenz New Media on the GEM Sapphire engine, and I did all the graphics.',
    ),
    anims: [
      { file: 'run', label: g('Schizoo, bieg', 'Schizoo, run') },
      { file: 'idle', label: g('Schizoo, rozglądanie', 'Schizoo, looking around') },
      { file: 'jump', label: g('Schizoo, skok', 'Schizoo, jump') },
      { file: 'flip', label: g('Schizoo, upadek', 'Schizoo, fall') },
      { file: 'roll', label: g('Schizoo, kula', 'Schizoo, roll') },
      { file: 'pee', label: g('Schizoo, siku', 'Schizoo, pee') },
      { file: 'hedgehog', label: g('Jeż', 'Hedgehog') },
      { file: 'tree', label: g('Drzewiec', 'Walking tree') },
      { file: 'poof', label: g('Zniknięcie', 'Poof') },
    ] },
  { slug: 'rabbit', title: 'Rabbit: Terror of the Wood', client: 'Gameleons', year: '2004', genre: g('Zręcznościowa ze skradaniem', 'Stealth arcade'), screens: 5, cover: 4,
    text: g(
      'Po polsku Zając Postrach Lasu. Zając, który żadnemu zwierzakowi nie przepuści, musi z zaskoczenia „wejść w interakcję” z każdym zwierzęciem na planszy: lisem, niedźwiedziem, dzikiem, kurą i psem. Podchodzi je od tyłu, chowa się w krzakach i pilnuje paska zapału, bo gdy dojdzie do 100, pada. Każde zwierzę zachowuje się inaczej: lis się rozgląda, dzik szarżuje, a kury uciekają do kurnika i alarmują inne.',
      'Released in Polish as Zając Postrach Lasu. A hare who won’t let any animal pass has to sneak up and “interact” with every animal on the level: fox, bear, boar, hen and dog. He approaches from behind, hides in bushes and watches his eagerness meter, because at 100 he collapses. Each animal behaves differently: the fox looks around, the boar charges, and hens run to the coop and alert the others.',
    ),
    anims: [
      { file: 'rabbit', label: g('Zając', 'Hare') },
      { file: 'fox', label: g('Lis', 'Fox') },
      { file: 'bear-turn', label: g('Niedźwiedź, obrót', 'Bear, turning') },
      { file: 'interaction', label: g('Interakcja', 'Interaction') },
      { file: 'poof', label: g('Chmura', 'Poof') },
    ] },
  { slug: 'raptor', title: 'Raptor: Heavy Squad', client: 'Gameleons', year: '2004', genre: g('Strzelanka', 'Shooter'), screens: 4, cover: 3,
    text: g(
      'Strzelanka z widokiem z boku: gracz steruje mechem, który strzela do wszystkiego, co się rusza. Trzy scenerie: zniszczone miasto na bagnach, most i miasto. Kąt ramion mecha wyznacza kierunek strzału, a obok broni podstawowej są bronie specjalne. Na drodze stają żołnierze (z minigunem, bazooką, saperzy, spadochroniarze, samobójcy), czołgi i helikoptery.',
      'A side-view shooter: the player controls a mech that shoots at everything that moves. Three settings: a ruined city in the swamps, a bridge and the city. The angle of the mech’s arms sets the direction of fire, and there are special weapons next to the main gun. In the way stand soldiers (minigunners, bazookas, sappers, paratroopers, suicide runners), tanks and helicopters.',
    ),
    anims: [
      { file: 'mech-walk', label: g('Mech, chód', 'Mech, walk') },
      { file: 'mech-aim', label: g('Mech, kąty ramion', 'Mech, arm angles') },
      { file: 'mech-fire', label: g('Mech, strzał', 'Mech, firing') },
      { file: 'soldier-run', label: g('Żołnierz, bieg', 'Soldier, run') },
      { file: 'soldier-shoot', label: g('Żołnierz, strzał', 'Soldier, shooting') },
      { file: 'soldier-bazooka', label: g('Żołnierz z bazooką', 'Bazooka soldier') },
    ] },
  { slug: 'alpha-zone', video: 'kPexSnpaokg', title: 'Alpha Zone', client: 'Gameleons', year: '2005', genre: g('Strzelanka 3D (FPS)', '3D shooter (FPS)'), screens: 5, cover: 3,
    text: g(
      'Strzelanka 3D z perspektywy pierwszej osoby. Akcja toczy się na Ferrinox 9, skolonizowanej planecie w systemie Alpha. System obrony kolonii nie zatrzymał wrogich statków, a ostatni mieszkańcy są ewakuowani. Gracz jest żołnierzem sił specjalnych, który ma zniszczyć Multi Reactor, centralny system kolonii z kluczowymi danymi o innych koloniach. Po drodze walczy z żołnierzami, grubasami, robotami Avenger i latającymi dronami, a do dyspozycji ma pistolet, strzelbę, minigun i działo plazmowe.',
      'A 3D first-person shooter set on Ferrinox 9, a colonised planet in the Alpha system. The colony defence system failed to stop the enemy ships, and the last inhabitants are being evacuated. The player is a special forces soldier sent to destroy the Multi Reactor, the colony’s central system holding critical data on other colonies. Along the way they fight soldiers, fat guys, Avenger robots and flying drones with a pistol, a shotgun, a minigun and a plasma gun.',
    ),
    anims: [
      { file: 'soldier-walk', label: g('Żołnierz, chód', 'Soldier, walk') },
      { file: 'soldier-shoot', label: g('Żołnierz, strzał', 'Soldier, shoot') },
      { file: 'soldier-death', label: g('Żołnierz, śmierć', 'Soldier, death') },
      { file: 'fatguy-walk', label: g('Grubas, chód', 'Fat guy, walk') },
      { file: 'fatguy-attack', label: g('Grubas, atak', 'Fat guy, attack') },
      { file: 'fatguy-death', label: g('Grubas, śmierć', 'Fat guy, death') },
      { file: 'avenger-walk', label: g('Avenger, chód', 'Avenger, walk') },
      { file: 'avenger-attack', label: g('Avenger, atak', 'Avenger, attack') },
      { file: 'avenger-death', label: g('Avenger, śmierć', 'Avenger, death') },
      { file: 'drone-fly', label: g('Dron, lot', 'Drone, flight') },
      { file: 'drone-attack', label: g('Dron, atak', 'Drone, attack') },
      { file: 'drone-death', label: g('Dron, wybuch', 'Drone, explosion') },
      { file: 'pistol', label: g('Pistolet', 'Pistol') },
      { file: 'shotgun', label: g('Strzelba', 'Shotgun') },
      { file: 'minigun', label: g('Minigun', 'Minigun') },
      { file: 'plasma', label: g('Działo plazmowe', 'Plasma gun') },
    ] },
  { slug: 'formula-extreme', title: 'Formula Extreme', client: 'Gameleons', year: '2008', genre: racing, screens: 5, cover: 4,
    text: g(
      'Wyścigi bolidów. Kwalifikacje decydują o polu startowym, a potem ściga się z rywalami na wymagających torach. Pit stop trzeba wykorzystać z głową, żeby nie stracić cennego czasu, a ustawienia bolidu pozwalają wycisnąć maksymalną prędkość. Gra miała dwie wersje: Formula Extreme (2007) z widokiem zza bolidu i Formula Extreme 08 (2008) z widokiem z kokpitu. Sprite’y pochodzą z drugiej.',
      'Formula racing. Qualifying decides the starting position, then you race your rivals on demanding tracks. The pit stop has to be used wisely so you don’t lose precious time, and the car settings let you squeeze out maximum speed. The game had two versions: Formula Extreme (2007) with a view from behind the car, and Formula Extreme 08 (2008) with a cockpit view. The sprites come from the latter.',
    ),
    anims: [
      { file: 'wheel', label: g('Kierownica, skręt', 'Steering wheel, turn') },
      { file: 'tyre', label: g('Opona, obrót', 'Tyre, spin') },
    ] },
  { slug: '4x4-extreme-rally', video: 'aQLj4Rxncoo', title: '4x4 Extreme Rally', client: 'Gameleons', year: '2006', genre: racing, screens: 4, cover: 3,
    text: g(
      'Gra rajdowa z trzema trybami rozgrywki i 27 trasami w trzech malowniczych sceneriach. Cztery samochody z tuningiem, nawierzchnie, które zmieniają prowadzenie auta, dynamiczna pogoda, animowane tła i cienie. W trybie Bluetooth można ścigać się ze znajomymi.',
      'A rally game with three game modes and 27 tracks across three scenic settings. Four tunable cars, track surfaces that change how the car handles, dynamic weather, animated backgrounds and shadows. Bluetooth mode lets you race your friends.',
    ),
    anims: [
      { file: 'blue', label: g('Niebieskie auto', 'Blue car') },
      { file: 'red', label: g('Czerwone auto', 'Red car') },
      { file: 'white', label: g('Białe auto', 'White car') },
      { file: 'green', label: g('Zielone auto', 'Green car') },
    ] },
  { slug: 'bubu', title: 'Bubu: The Great Escape', client: 'Gameleons', year: '2004', genre: g('Przygodowa', 'Adventure'), screens: 8, cover: 4,
    text: g(
      'Przygodówka o Bubu, zielonym stworku z kosmosu, który zgubił drogę do domu i wylądował na planecie Bombadoo. Gdy zaczął pytać tubylców o drogę na Zyxerion TB456, uznali go za wariata i zamknęli w szpitalu psychiatrycznym. Trzeba z niego uciec: szpital ma trzy piętra, piwnicę i ponad 15 pomieszczeń, wiele zamkniętych na klucz, a po korytarzach krążą strażnicy, lekarze i pacjenci. Walczyć można, ale lepiej ich przechytrzyć, na przykład przebraniem albo zatrutą pizzą. Przedmioty trzeba znajdować, łączyć i używać we właściwych miejscach, a dialogi są pełne humoru i aluzji. Wydawca reklamował ją jako pierwszą prawdziwą przygodówkę na telefon.',
      'An adventure about Bubu, a green creature from outer space who got lost on the way home and landed on the planet Bombadoo. When he asked the locals the way to Zyxerion TB456, they declared him a lunatic and locked him in a psychiatric hospital. Now he has to escape: the hospital has three floors, a basement and over 15 rooms, many of them locked, and the corridors are full of guards, doctors and patients. Fighting is possible, but outsmarting them works better, with a disguise or a poisoned pizza, for example. Items have to be found, combined and used in the right places, and the dialogue is full of humour and allusions. The publisher billed it as the first real adventure game for a mobile phone.',
    ),
    anims: [
      { file: 'bubu-walk', label: g('Bubu, chód', 'Bubu, walk') },
      { file: 'guard-walk', label: g('Strażnik, chód', 'Guard, walk') },
      { file: 'guard-fall', label: g('Strażnik, upadek', 'Guard, fall') },
    ] },
  { slug: 'gill-wymiatacz', title: 'Gill Wymiatacz', client: 'Gameleons', year: '2005', genre: g('Zręcznościowa', 'Arcade'), screens: 5, cover: 3,
    text: g(
      'Gill to z pozoru zwykły mieszkaniec polskiego blokowiska, który na co dzień zamiata chodniki. Ma jednak drugą, ukrytą osobowość: Gill Wymiatacz, postrach chuliganów i bandytów. Kiedy życie da mu w kość, puszczają mu nerwy i staje do walki. Gra miała humorystyczny, lekko obleśny klimat: przy przemianie Gill wywraca się na lewą stronę i z brzuchacza staje się kolesiem z mega klatą.',
      'Gill looks like an ordinary resident of a Polish housing estate who sweeps the pavements every day. But he has a second, hidden personality: Gill the Sweeper, the terror of hooligans and thugs. When life knocks him down, he snaps and fights back. The game had a humorous, slightly gross tone: to transform, Gill turns himself inside out and goes from pot-bellied to ripped.',
    ),
    anims: [
      { file: 'gill-walk', label: g('Gill, chód', 'Gill, walk') },
      { file: 'gill-sweep', label: g('Gill, zamiatanie', 'Gill, sweeping') },
      { file: 'gill-swing', label: g('Gill, cios miotłą', 'Gill, broom swing') },
      { file: 'gill-fall', label: g('Gill, upadek', 'Gill, fall') },
      { file: 'thug-walk', label: g('Chuligan, chód', 'Thug, walk') },
      { file: 'thug-attack', label: g('Chuligan, atak', 'Thug, attack') },
      { file: 'clock', label: g('Budzik', 'Alarm clock') },
    ] },
  { slug: 'race-2-kill', title: 'Race 2 Kill', client: 'Gameleons', year: '2005', genre: g('Wyścigi z bronią', 'Combat racing'), screens: 8, cover: 2,
    text: g(
      'Wyścigi widziane z góry, w których liczy się nie tylko prędkość. Trasy w różnych sceneriach, od pustyni po las, samochody z parametrami do wyboru, mistrzostwa oraz bonusy i broń rozrzucone po torze, którymi można wyeliminować rywali.',
      'A top-down racer where speed is not the only thing that counts. Tracks in different settings, from desert to forest, cars with stats to choose from, a championship mode, and power-ups and weapons scattered along the track to take out your rivals.',
    ),
    anims: [
      { file: 'car1', label: g('Czerwone auto', 'Red car') },
      { file: 'car2', label: g('Niebieskie auto', 'Blue car') },
      { file: 'car3', label: g('Żółte auto', 'Yellow car') },
      { file: 'car4', label: g('Zielone auto', 'Green car') },
      { file: 'boom', label: g('Wybuch', 'Explosion') },
      { file: 'explosion', label: g('Trafienie', 'Hit') },
    ],
    effects: [
      { file: 'rocket', label: g('Rakieta', 'Rocket') },
      { file: 'coin-gold', label: g('Złota moneta', 'Gold coin') },
      { file: 'coin-silver', label: g('Srebrna moneta', 'Silver coin') },
      { file: 'bonus-green', label: g('Bonus zielony', 'Green bonus') },
      { file: 'bonus-blue', label: g('Bonus niebieski', 'Blue bonus') },
      { file: 'bonus-red', label: g('Bonus czerwony', 'Red bonus') },
      { file: 'mine', label: g('Mina', 'Mine') },
      { file: 'fire', label: g('Ogień', 'Fire') },
    ] },
  { slug: 'world-volleyball', title: 'World Volleyball', client: 'Gameleons', year: '2005', genre: sport, screens: 12, cover: 2,
    text: g(
      'Najpierw powstała jedna podstawowa gra, a potem pod szyldem polskich reprezentacji wypuściliśmy osobne wydania: Siatkarskie Złotka z siatkarkami i Siatkarskie Orły z siatkarzami. Żeby zmieścić więcej drużyn i oszczędzić pamięć telefonu, narysowaliśmy tylko kilka animacji ciała, a na nie nakładaliśmy różne głowy. Drużyny różniły się strojami i twarzami zawodników.',
      'First we made one base game, then released separate editions branded with the Polish national teams: Siatkarskie Złotka with the women’s team and Siatkarskie Orły with the men’s. To fit more teams and save phone memory, we drew only a few body animations and put different heads on them. Teams differed by kit and by the players’ faces.',
    ),
    anims: [
      { file: 'head-swap', label: g('Jedno ciało, różne głowy', 'One body, different heads') },
      { file: 'bump', label: g('Odbicie', 'Bump') },
      { file: 'dive', label: g('Rzut obronny', 'Dive') },
      { file: 'ready', label: g('Siatkarka', 'Player') },
      { file: 'ball', label: g('Piłka', 'Ball') },
    ] },
  { slug: 'block-n-roll', title: "Block'N Roll", client: 'Gameleons', year: '2008', genre: g('Logiczna', 'Puzzle'), screens: 2, cover: 2,
    text: g(
      'Gra logiczna dla lubiących trudne zadania: turla się kolorowe kostki po izometrycznej planszy i układa z nich grupy w tych samych kolorach, żeby zdobywać punkty. Pola planszy i klocki mają specjalne właściwości, a po drodze jest dużo bonusów. Można grać samemu albo w pojedynku dla dwóch graczy.',
      'A puzzle game for anyone who likes a tough challenge: roll coloured cubes across an isometric board and group them by colour to score points. Board fields and blocks have special properties, and there are plenty of bonuses along the way. Play alone or in a duel for two players.',
    ),
    anims: [
      { file: 'red-jump', label: g('Czerwona kulka, skok', 'Red ball, jump') },
      { file: 'red-faces', label: g('Czerwona kulka, miny', 'Red ball, faces') },
      { file: 'blue-jump', label: g('Niebieska kulka, skok', 'Blue ball, jump') },
      { file: 'blue-faces', label: g('Niebieska kulka, miny', 'Blue ball, faces') },
    ],
    effects: [
      { file: 'coin', label: g('Moneta', 'Coin') },
      { file: 'sparkle', label: g('Iskry', 'Sparkle') },
      { file: 'sleep', label: g('Sen', 'Sleep') },
      { file: 'kaboom', label: g('Wybuch', 'Explosion') },
    ] },
  { slug: 'pirates', title: 'Pirates', client: 'Gameleons', year: '2005', genre: g('Strategia handlowa', 'Trading strategy'), screens: 8, cover: 4,
    text: g(
      'Żegluga i handel między karaibskimi miastami. Statki kupuje się w dokach, towary na targu, a po drodze jest jeszcze tawerna. Każda lokacja ma własną ilustrację, a statki cztery klasy, każdą w ośmiu kierunkach.',
      'Sailing and trading between Caribbean towns. Ships are bought at the docks, goods at the market, and there is a tavern along the way. Every location has its own illustration, and the ships come in four classes, each in eight directions.',
    ),
    anims: [
      { file: 'smoke', label: g('Wystrzał', 'Cannon smoke') },
      { file: 'splash', label: g('Plusk', 'Splash') },
      { file: 'fire', label: g('Ogień', 'Fire') },
    ] },
  { slug: 'pirates-den', video: 'i65Jw-Cds9E', title: "Pirates' Den", client: 'Gameleons', year: '2008', genre: g('Gra w kości', 'Dice game'), screens: 5, cover: 3,
    text: g(
      'Gra w kości przy stole w pirackiej tawernie, z dialogami między rozgrywkami. Gracz wędruje od tawerny do tawerny, zbiera dukaty i w końcu staje do Turnieju Trzech Czaszek. Są też tryby Liar’s Dice i gra na jednym telefonie (hot seat). Przeciwnicy to złożone z części postacie, które mrugają, mówią i reagują na wynik. W polskiej wersji wydana jako Piracka szulerka.',
      'A dice game at a table in a pirate tavern, with dialogue between rounds. The player travels from tavern to tavern, collects ducats and finally enters the Tournament of Three Skulls. There are also Liar’s Dice and hot seat modes. Opponents are characters assembled from parts that blink, talk and react to the result. Released in Polish as Piracka szulerka.',
    ),
    anims: [
      { file: 'captain-talk', label: g('Kapitan, mówi', 'Captain, talking') },
      { file: 'captain-react', label: g('Kapitan, reakcja', 'Captain, reaction') },
      { file: 'green-talk', label: g('Pirat w zielonym, mówi', 'Pirate in green, talking') },
      { file: 'green-react', label: g('Pirat w zielonym, reakcja', 'Pirate in green, reaction') },
      { file: 'bandana-talk', label: g('Pirat w chuście, mówi', 'Pirate in a bandana, talking') },
      { file: 'bandana-react', label: g('Pirat w chuście, reakcja', 'Pirate in a bandana, reaction') },
      { file: 'woman-talk', label: g('Piratka, mówi', 'Pirate woman, talking') },
      { file: 'woman-react', label: g('Piratka, reakcja', 'Pirate woman, reaction') },
    ],
    effects: [
      { file: 'dice', label: g('Kość, turlanie', 'Die, rolling') },
    ] },
  { slug: '4x4-extreme-rally-3d', title: '4x4 Extreme Rally 3D', client: 'Gameleons', year: '2007', genre: racing, screens: 4, cover: 3,
    text: g(
      'Gra 4x4 Extreme Rally z 2006 roku, wydana w nowej odsłonie 3D. Dziś to nic nadzwyczajnego, ale wówczas 3D na telefonie komórkowym to był ogromny skok technologiczny. To były czasy PlayStation 2, a my mieliśmy do dyspozycji ekran 176 × 208 pikseli.',
      '4x4 Extreme Rally from 2006, released as a new 3D edition. Nothing special today, but back then 3D on a mobile phone was a huge technological leap. This was the PlayStation 2 era, and we had a 176 × 208 pixel screen to work with.',
    ) },
];

/** Tytuł z rokiem w nawiasie, np. „Viki Vans (2006)”: rok daje kontekst, że to gry sprzed lat. */
export const withYear = (title: string, slug: string) => {
  const y = games.find((x) => x.slug === slug)?.year;
  return y ? `${title} (${y})` : title;
};

/** Gatunek gry w danym języku (podpis kart gier na stronie głównej). */
export const genreOf = (slug: string, lang: 'pl' | 'en') => games.find((x) => x.slug === slug)?.genre?.[lang] ?? '';

/** Sam rok gry (podpis kart: gatunek, tytuł, rok w osobnych liniach). */
export const yearOf = (slug: string) => games.find((x) => x.slug === slug)?.year;

/** Klucz obrazu okładki karty: plik cover.* albo ekran z gry o numerze cover (domyślnie 01). */
export const gameCover = (x: Game) => (hasImg(`games/${x.slug}/cover`) ? `games/${x.slug}/cover` : `games/${x.slug}/${String(x.cover ?? 1).padStart(2, '0')}`);

/** Gry pokazywane w zapowiedzi archiwum (strona główna, portfolio): pierwsze cztery z listy. */
export const teaserGames = games.slice(0, 4).map((x) => x.slug);

// Wszystkie dane firmy w jednym miejscu. Komponenty biorą treści stąd.
// Źródło faktów: obecna strona wrobud-zabytki.pl (przekazane w briefie).

export type Lang = 'pl' | 'de';

export const site = {
  demo: true, // wersja koncepcyjna → noindex, nofollow
  name: 'WROBUD-ZABYTKI Sp. z o.o.',
  shortName: 'WROBUD-ZABYTKI',
  concept: {
    text: 'Wstępna koncepcja nowej strony przygotowana przez Witrynownię. To nie jest oficjalna strona WROBUD-ZABYTKI.',
    textDe: 'Unverbindlicher Entwurf einer neuen Website von Witrynownia. Dies ist nicht die offizielle Website von WROBUD-ZABYTKI.',
    author: 'Witrynownia',
    url: 'https://witrynownia.com',
  },
  web3formsKey: '', // pusty = tryb demo (formularz nic nie wysyła)
  privacyUrl: '', // [DO UZUPEŁNIENIA] polityka prywatności

  offices: [
    {
      id: 'wroclaw',
      label: { pl: 'Siedziba', de: 'Hauptsitz' },
      company: 'WROBUD-ZABYTKI Sp. z o.o.',
      street: 'ul. Kościuszki 108a/4',
      postal: '50-441',
      city: 'Wrocław',
      country: 'Polska',
      phone: '+48 71 78 99 223',
      phoneHref: 'tel:+48717899223',
      email: 'biuro@wrobud-zabytki.pl',
    },
    {
      id: 'berlin',
      label: { pl: 'Oddział w Niemczech', de: 'Niederlassung Deutschland' },
      company: 'WROBUD DENKMALPFLEGE GmbH',
      street: 'Rhinstr. 71',
      postal: '10315',
      city: 'Berlin',
      country: 'Niemcy',
      phone: '+49 30 54 190 80',
      phoneHref: 'tel:+49305419080',
      email: '',
    },
  ],

  facts: [
    { value: 450, prefix: 'ponad', label: 'obiektów poddanych renowacji przez firmę lub z jej udziałem', count: true },
    { value: 1991, prefix: 'od', label: 'doświadczenie na rynku budowlano-konserwatorskim (WROBUD)', count: false },
    { value: 4, prefix: 'kraje', label: 'Polska, Niemcy, Dania, Norwegia', count: true },
    { value: 'Berlin', prefix: 'oddział', label: 'WROBUD DENKMALPFLEGE GmbH', count: false },
  ],

  services: [
    {
      title: 'Elewacje ceglane i sztukatorskie',
      text: 'Kompleksowa konserwacja elewacji: tynki renowacyjne, wystrój sztukatorski, portale, ryzality, cokoły, gzymsy i obramienia z piaskowca.',
      examples: 'Pałac w Krzyżowicach · ul. Roosevelta 5A we Wrocławiu · Humboldt-Universität w Berlinie',
    },
    {
      title: 'Klatki schodowe',
      text: 'Konserwacja i renowacja zabytkowych klatek schodowych, w tym ich stiuków.',
      examples: 'Bodemuseum w Berlinie – stiuki klatki schodowej',
    },
    {
      title: 'Malowidła i stiuki',
      text: 'Konserwacja malowideł, stiuków i sufitów, prace sztukatorskie i pozłacanie we wnętrzach.',
      examples: 'Tiepolo-Kabinett w Bodemuseum · Bundesrat · Willa Söhnlein-Pabst w Wiesbaden',
    },
    {
      title: 'Rekonstrukcje',
      text: 'Rekonstrukcja elementów zabytkowych: stolarki, a na wieżach ratuszowych – iglic, szpiców, miedzianych kul i tarcz zegarowych.',
      examples: 'Ratusz w Świebodzicach · Sąd Rejonowy w Zgorzelcu',
    },
    {
      title: 'Prace konserwatorsko-budowlane',
      text: 'Wszelkie usługi konserwatorsko-budowlane: od murów i posadzek po bruk i otoczenie zabytku.',
      examples: 'Posadzki z marmuru w Grębocicach · dziedziniec w Krzyżowicach · mury cmentarne w Jeleniej Górze',
    },
  ],

  steps: [
    { title: 'Kosztorys', text: 'Opracowanie kosztorysu prac.' },
    { title: 'Program konserwatorski', text: 'Opracowanie programu prac konserwatorskich.' },
    { title: 'Nadzór konserwatorski', text: 'Zabezpieczenie nadzoru konserwatorskiego w trakcie prac.' },
    { title: 'Dokumentacja powykonawcza', text: 'Opracowanie dokumentacji po zakończeniu prac.' },
  ],

  categories: [
    { id: 'ratusze', label: 'Ratusze' },
    { id: 'palace-koscioly', label: 'Pałace i kościoły' },
    { id: 'publiczne', label: 'Budynki publiczne' },
    { id: 'kamienice', label: 'Kamienice' },
  ],

  // Realizacje w Polsce. featured = widoczne od razu w siatce (6 wyróżnionych).
  projectsPL: [
    {
      title: 'Pałac w Krzyżowicach',
      place: 'Krzyżowice',
      category: 'palace-koscioly',
      register: '',
      scope: 'Wykonanie elewacji: nowe tynki renowacyjne, renowacja portali, ryzalitów i cokołów z piaskowca, nowe parapety z piaskowca, wymiana stolarki z zachowaniem zabytkowego charakteru, brukowanie dziedzińca w formie rozety.',
      value: '1 143 504,14 zł',
      valueLabel: 'Wartość robót',
      photo: 'krzyzowice.jpg',
      focus: '50% 0%',
      zoom: 1.15,
      featured: true,
    },
    {
      title: 'Ratusz w Świebodzicach',
      place: 'Świebodzice',
      category: 'ratusze',
      register: 'nr 1688',
      scope: 'Restauracja wszystkich elewacji i wieży: konstrukcja murowa, pokrycie dachu wieży, iglica, miedziana kula, tarcze zegarowe.',
      value: '',
      valueLabel: '',
      photo: 'swiebodzice.jpg',
      focus: '50% 22%',
      featured: true,
    },
    {
      title: 'Ratusz w Gryfowie Śląskim',
      place: 'Gryfów Śląski',
      category: 'ratusze',
      register: 'nr A/832/1122',
      scope: 'Renowacja elewacji i obramień z piaskowca, szpica wieży z mechanizmem wiatromierza.',
      value: '',
      valueLabel: '',
      photo: 'gryfow.jpg',
      focus: '50% 30%',
      featured: true,
    },
    {
      title: 'Barokowe kaplice nagrobne',
      place: 'Jelenia Góra',
      category: 'palace-koscioly',
      register: 'nr 617',
      scope: 'Rewitalizacja zespołu kaplic przy kościele pw. Podwyższenia Krzyża Świętego: tynki, mury cmentarne, chodniki, zieleń, iluminacja kaplic.',
      value: '',
      valueLabel: '',
      photo: 'jelenia-gora.jpg',
      focus: '50% 50%',
      featured: true,
    },
    {
      title: 'Dom Pomocy Społecznej, budynek nr 7',
      place: 'Legnickie Pole',
      category: 'publiczne',
      register: '',
      scope: 'Odnowienie elewacji frontowej (1 388 m²), kamienne gzymsy, portal i zabytkowa brama.',
      value: '348 598,08 zł',
      valueLabel: 'Wartość robót brutto',
      photo: 'legnickie-pole.jpg',
      focus: '50% 0%',
      zoom: 1.15,
      featured: true,
    },
    {
      title: 'Budynki przy ul. Słowiańskiej 7 i Łukasińskiego 4',
      place: 'Wrocław',
      category: 'kamienice',
      register: '',
      scope: 'Remont elewacji z ociepleniem.',
      value: '523 426,01 zł',
      valueLabel: 'Wartość robót',
      photo: 'lukasinskiego.jpg',
      focus: '50% 0%',
      zoom: 1.15,
      featured: true,
    },
    {
      title: 'Budynek przy ul. Roosevelta 5A',
      place: 'Wrocław',
      category: 'publiczne',
      register: 'Wrocław nr 402/WM',
      scope: 'Rewitalizacja budynku na obiekt kulturalny, elewacja z wystrojem sztukatorskim.',
      value: '',
      valueLabel: '',
      photo: '',
      focus: '',
      featured: false,
    },
    {
      title: 'Kościół pw. św. Marcina',
      place: 'Grębocice',
      category: 'palace-koscioly',
      register: '',
      scope: 'Remont wnętrza, posadzki z marmuru.',
      value: '',
      valueLabel: '',
      photo: '',
      focus: '',
      featured: false,
    },
    {
      title: 'Sąd Rejonowy w Zgorzelcu',
      place: 'Zgorzelec',
      category: 'publiczne',
      register: '',
      scope: 'Renowacja zabytkowych wnętrz i rekonstrukcja stolarki.',
      value: '',
      valueLabel: '',
      photo: '',
      focus: '',
      featured: false,
    },
    {
      title: 'Budynek administracyjny',
      place: 'Wrocław',
      category: 'publiczne',
      register: 'Wrocław nr 212',
      scope: 'Renowacja elewacji i elementów z piaskowca.',
      value: '',
      valueLabel: '',
      photo: '',
      focus: '',
      featured: false,
    },
  ],

  // Realizacje w Niemczech
  projectsDE: [
    { title: 'Neues Museum', place: 'Berlin Mitte', scope: 'Konserwacja elewacji, egipski i grecki podwórzec.' },
    { title: 'Bodemuseum', place: 'Berlin Mitte', scope: 'Konserwacja sufitów Tiepolo-Kabinett i stiuków klatki schodowej.' },
    { title: 'Bundesrat', place: 'Leipziger Str. 3–4, Berlin', scope: 'Konserwacja stiuków i prace sztukatorskie we wnętrzach.' },
    { title: 'St. Hedwigs-Kathedrale', place: 'Berlin Mitte', scope: 'Prace murarskie, tynkarskie, sztukatorskie i malarskie.' },
    { title: 'Humboldt-Universität', place: 'Berlin Mitte', scope: 'Konserwacja elewacji.' },
    { title: 'Willa Söhnlein-Pabst', place: 'Wiesbaden', scope: 'Konserwacja wnętrz, pozłacanie, malowidła.' },
    { title: 'Zamek Pülswerda', place: 'Arzberg', scope: 'Konserwacja elewacji i wnętrz.' },
    { title: 'Schiller-Nationalmuseum', place: 'Marbach', scope: 'Prace tynkarskie, sztukatorskie, malarskie.' },
    { title: 'St. Elisabeth-Kirche, St. Michael-Kirche, Heilig-Geist-Kirche', place: 'Berlin · Werder', scope: 'Kościoły w Berlinie i w Werder.' },
    { title: 'Kamienice w Berlinie', place: 'Prenzlauer Berg · Charlottenburg · Kreuzberg', scope: 'Kamienice w trzech dzielnicach Berlina.' },
  ],

  audiences: [
    {
      title: 'Inwestorzy publiczni',
      who: 'Samorządy, sądy, instytucje',
      proof: 'Ratusze w Świebodzicach i Gryfowie Śląskim, Sąd Rejonowy w Zgorzelcu, Dom Pomocy Społecznej w Legnickim Polu.',
    },
    {
      title: 'Parafie',
      who: 'Kościoły, kaplice, zespoły sakralne',
      proof: 'Kościół pw. św. Marcina w Grębocicach, barokowe kaplice nagrobne w Jeleniej Górze, St. Hedwigs-Kathedrale w Berlinie.',
    },
    {
      title: 'Wspólnoty i właściciele kamienic',
      who: 'Elewacje, klatki schodowe, sztukateria',
      proof: 'Remont elewacji z ociepleniem przy ul. Słowiańskiej 7 i Łukasińskiego 4 we Wrocławiu, kamienice w Berlinie.',
    },
    {
      title: 'Inwestorzy w Niemczech',
      who: 'Obsługa przez oddział w Berlinie',
      proof: 'WROBUD DENKMALPFLEGE GmbH – realizacje m.in. Neues Museum, Bodemuseum, Bundesrat.',
    },
  ],
} as const;

// Teksty, które mają wersję niemiecką (hero, O firmie, nawigacja).
// Reszta strony DE pozostaje po polsku do czasu wdrożenia.
export const t = {
  pl: {
    nav: { about: 'O firmie', services: 'Usługi', projects: 'Realizacje', contact: 'Kontakt', cta: 'Zapytanie ofertowe', call: 'Zadzwoń', menu: 'Menu' },
    hero: {
      eyebrow: 'Wrocław · Berlin',
      title: 'Konserwacja i rekonstrukcja zabytków',
      titleAccent: 'z doświadczeniem od 1991 roku',
      lead: 'Elewacje ceglane i sztukatorskie, klatki schodowe, malowidła i stiuki. Ponad 450 obiektów odnowionych przez nas lub z naszym udziałem – w Polsce, Niemczech, Danii i Norwegii.',
      ctaProjects: 'Zobacz realizacje',
      ctaQuote: 'Zapytanie ofertowe',
      photoAlt: 'Odnowiona elewacja zabytkowego budynku – realizacja WROBUD-ZABYTKI',
    },
    about: {
      kicker: 'O firmie',
      title: 'Tradycja WROBUD, specjalizacja w zabytkach',
      p1: 'WROBUD-ZABYTKI Sp. z o.o. działa od 2002 roku. Spółka wydzieliła się z firmy WROBUD, obecnej na rynku budowlano-konserwatorskim od 1991 roku. Udziałowcami są osoby prywatne.',
      p2: 'Zajmujemy się kompleksową konserwacją i rekonstrukcją obiektów zabytkowych. Doświadczenie zdobywaliśmy na budowach w Polsce, Niemczech, Danii i Norwegii. Pracują u nas wysoko kwalifikowani specjaliści, a roboty prowadzimy pod nadzorem budowlanym i konserwatorskim.',
      p3: 'Ponad 450 obiektów poddanych renowacji przez nas lub przy naszym współudziale – także jako podwykonawca. Efekty potwierdzają bezusterkowe protokoły odbioru przez inwestorów i służby konserwatorskie.',
      points: [
        'Prace zawsze zgodne ze sztuką budowlaną i zaleceniami konserwatora',
        'Gwarancja na wszystkie usługi i wyroby',
        'Listy referencyjne do realizacji w Polsce',
      ],
      timeline: [
        { year: '1991', text: 'Firma WROBUD rozpoczyna działalność budowlano-konserwatorską' },
        { year: '2002', text: 'Powstaje WROBUD-ZABYTKI Sp. z o.o.' },
        { year: 'Dziś', text: 'Siedziba we Wrocławiu, oddział w Berlinie' },
      ],
      photoAlt: 'Detal odnowionej elewacji zabytkowej',
    },
    deNote: '',
  },
  de: {
    nav: { about: 'Über uns', services: 'Leistungen', projects: 'Referenzen', contact: 'Kontakt', cta: 'Angebotsanfrage', call: 'Anrufen', menu: 'Menü' },
    hero: {
      eyebrow: 'Wrocław · Berlin',
      title: 'Konservierung und Rekonstruktion von Baudenkmälern',
      titleAccent: 'mit Erfahrung seit 1991',
      lead: 'Ziegel- und Stuckfassaden, Treppenhäuser, Wandmalereien und Stuck. Über 450 Objekte, die von uns oder unter unserer Mitwirkung restauriert wurden – in Polen, Deutschland, Dänemark und Norwegen.',
      ctaProjects: 'Referenzen ansehen',
      ctaQuote: 'Angebotsanfrage',
      photoAlt: 'Restaurierte Fassade eines denkmalgeschützten Gebäudes – Projekt von WROBUD-ZABYTKI',
    },
    about: {
      kicker: 'Über uns',
      title: 'Tradition von WROBUD, spezialisiert auf Baudenkmäler',
      p1: 'Die WROBUD-ZABYTKI Sp. z o.o. besteht seit 2002. Sie ging aus dem Unternehmen WROBUD hervor, das seit 1991 im Bereich Bau und Denkmalpflege tätig ist. Gesellschafter sind Privatpersonen.',
      p2: 'Wir sind auf die umfassende Konservierung und Rekonstruktion denkmalgeschützter Objekte spezialisiert. Unsere Erfahrung haben wir auf Baustellen in Polen, Deutschland, Dänemark und Norwegen gesammelt. Bei uns arbeiten hochqualifizierte Fachkräfte, und alle Arbeiten werden unter bau- und denkmalpflegerischer Aufsicht ausgeführt.',
      p3: 'Über 450 Objekte wurden von uns oder unter unserer Mitwirkung restauriert – auch als Nachunternehmer. Die Ergebnisse belegen mängelfreie Abnahmeprotokolle der Bauherren und der Denkmalbehörden.',
      points: [
        'Arbeiten stets nach den Regeln der Baukunst und den Vorgaben der Denkmalpflege',
        'Gewährleistung auf alle Leistungen und Erzeugnisse',
        'Referenzschreiben für Projekte in Polen',
      ],
      timeline: [
        { year: '1991', text: 'Das Unternehmen WROBUD beginnt seine Tätigkeit in Bau und Denkmalpflege' },
        { year: '2002', text: 'Gründung der WROBUD-ZABYTKI Sp. z o.o.' },
        { year: 'Heute', text: 'Hauptsitz in Wrocław, Niederlassung in Berlin' },
      ],
      photoAlt: 'Detail einer restaurierten historischen Fassade',
    },
    deNote: 'Die folgenden Abschnitte sind in diesem Entwurf noch auf Polnisch. Die vollständige deutsche Fassung entsteht bei der Umsetzung der Website.',
  },
} as const;

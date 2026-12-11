# Zdjęcia do wgrania

Wgraj pliki do katalogu `public/zdjecia/` (na GitHubie: wejdź w folder `public/zdjecia` → **Add file → Upload files**).
Nazwy muszą być dokładnie takie jak niżej (małe litery, bez polskich znaków).
Po wgraniu strona sama się przebuduje (ok. 1–2 min) i zdjęcia zastąpią ramki-zaślepki – bez zmian w kodzie.

Zdjęcia z obecnej strony są małe, dlatego:
- na komputerze nie są rozciągane na całą szerokość ekranu (hero to kadr po prawej stronie, nie tło),
- kadrowanie jest automatyczne (`object-fit: cover`), więc proporcje oryginału nie muszą się zgadzać,
- w hero zdjęcie dostaje delikatne niebieskie przyciemnienie.

| Plik | Gdzie na stronie | Kadr na stronie | Co ma przedstawiać |
|---|---|---|---|
| `hero.jpg` | Hero (pierwszy ekran) | 4:3 na telefonie, ok. 1:1 na komputerze | Najlepsze zdjęcie ratusza lub elewacji |
| `krzyzowice.jpg` | Realizacje – karta | 3:2 | Pałac w Krzyżowicach |
| `swiebodzice.jpg` | Realizacje – karta | 3:2 | Ratusz w Świebodzicach |
| `gryfow.jpg` | Realizacje – karta | 3:2 | Ratusz w Gryfowie Śląskim |
| `jelenia-gora.jpg` | Realizacje – karta | 3:2 | Barokowe kaplice nagrobne w Jeleniej Górze |
| `legnickie-pole.jpg` | Realizacje – karta | 3:2 | Legnickie Pole, DPS budynek nr 7 |
| `lukasinskiego.jpg` | Realizacje – karta | 3:2 | Wrocław, ul. Łukasińskiego 4 |
| `o-firmie.jpg` | Sekcja O firmie | 4:3 na telefonie, 4:5 na komputerze | Dowolne zdjęcie z realizacji (najlepiej detal: sztukateria, piaskowiec) |

Format: JPG. Jeśli któreś zdjęcie ma szerokość poniżej ok. 500 px, lepiej dać je w `o-firmie.jpg` lub na kartę niż do hero.

Uwaga: to prawdziwe zdjęcia realizacji firmy – nie zastępujemy ich obrazami generowanymi (AI),
bo pokazywałyby obiekty, których firma nie odnawiała.
Realizacje bez zdjęć (Roosevelta 5A, Grębocice, Zgorzelec, budynek administracyjny we Wrocławiu) mają karty tekstowe.

## Stan
Wszystkie zdjęcia z tabeli są wgrane. Logo: `wro-bud-logo.png` (oryginał) oraz `wro-bud-logo-web.png`
(ta sama grafika z usuniętym jasnym tłem – używana w nawigacji i stopce).
Daty z aparatu w rogach zdjęć są ukryte przez kadrowanie (ustawienia `focus`/`zoom` w `src/data/site.ts`).

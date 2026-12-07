# Design

## Zasada nadrzędna: nie zmieniaj designu

Kod ma odtwarzać makietę z Figmy dokładnie. Gdy Figma czegoś nie pokazuje, powiedz to wprost
i oznacz swoje założenie. Przykład: stan „current” w `NavLink` jest tylko w opisie komponentu
(magenta + podkreślenie + `aria-current="page"`), nie ma go narysowanego, więc kolor wzięto
taki jak przy hover, a grubość i odsunięcie podkreślenia są domyślne i wymagają potwierdzenia projektanta.

## Figma

- Plik „PS Hi-Fi”: `KEeYXa2v9EHcMh95C4xxpc`. Nagłówek desktop: węzeł `8628:43100`.
- Przed implementacją z Figmy pobierz kontekst projektu, a po zmianie porównaj wynik z makietą.

## Tokeny

- Źródło wartości: `:root` w `src/styles/index.css`. Mapowanie na klasy: `tailwind.config.js`.
- Odstępy, zaokrąglenia, rozmiary czcionek i cień przycisku są takie same jak domyślne w Tailwindzie,
  więc nie powielamy ich jako tokenów.
- Czcionka: Inter 400 / 500 / 600, pakiety `latin` i `latin-ext` (polskie znaki), importy w `src/main.jsx`.

## Ikony

- Material Symbols **Rounded** z Google Fonts. Lista używanych ikon to `icon_names` w `index.html`.
- Nowa ikona: dopisz jej nazwę do `icon_names` (alfabetycznie) i użyj `<Icon name="nazwa" />`.
- Figma w opisach pisze „Outlined”, ale geometria strzałki zgadza się z Rounded. To świadoma decyzja.

## Logo

Cztery pliki SVG w `src/assets/logo/` ułożone procentowymi odsunięciami w `Logo.jsx` (ramka 160,8 × 48 px).
Nie przerysowuj, nie edytuj i nie wklejaj ścieżek SVG do kodu.

## Menu

- Kursy: mega menu na całą szerokość treści pod nagłówkiem. Rekrutacja: mały dropdown pod linkiem.
- Otwierają się na hover (mysz), zamykają po `closeDelay` (domyślnie 150 ms).
- Poniżej 1024 px linki zjeżdżają pod logo. To decyzja robocza, **nie jest z Figmy** (brak hamburgera).

## Wymiary kontrolne przy 1440 px

Nagłówek 80 px wysokości, logo 160,8 × 48, przycisk CTA 48 px wysokości, panel mega menu 1280 px szerokości
i 368 px wysokości, 88 px od góry, promień 16 px. Użyj ich do sprawdzenia, czy zmiana niczego nie rozjechała.

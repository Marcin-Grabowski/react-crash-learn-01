# Projekt

Projekt do nauki Reacta. Właściciel uczy się, a kod odtwarza makiety z Figmy „PS Hi-Fi”
(nagłówek z menu rozwijanymi na hover i sekcja Hero).

## Stack

- React 19 (komponenty funkcyjne, hooki), Vite 8, bez routera, bez TypeScriptu, bez testów
- Tailwind CSS **3.4** (nie v4): konfiguracja w `tailwind.config.js`, tokeny w `src/styles/index.css`
- Czcionka Inter przez `@fontsource/inter` (importy w `src/main.jsx`)
- ESLint 10 (flat config w `eslint.config.js`)
- Katalog **nie jest repozytorium git** (ma tylko `.gitignore`), więc nie ma jak cofnąć usunięcia pliku

## Polecenia

| Polecenie | Co robi |
|---|---|
| `npm run dev` | serwer deweloperski na `http://localhost:3000` (port ustawiony w `vite.config.js`) |
| `npm run lint` | ESLint dla całego projektu |
| `npm run build` | build produkcyjny do `dist/` |
| `npm run preview` | podgląd builda |

## Struktura `src/`

```
src/
├── assets/logo/            magenta, lime, cyan, text (.svg)
├── components/
│   ├── ui/                 klocki używane w wielu miejscach (Icon, CtaButton)
│   └── layout/             to, co jest na każdej stronie
│       ├── MainLayout.jsx  Header + <main>{children}</main>
│       └── header/         Header, Logo, NavLink, MegaMenu, DropdownMenu, header-data.js
├── pages/
│   └── home/               to, co jest tylko na stronie głównej (HomePage, Hero, hero.css)
├── styles/index.css        dyrektywy Tailwinda + tokeny w :root
├── App.jsx                 <MainLayout><HomePage /></MainLayout>
└── main.jsx                punkt wejścia, czcionki
```

Przepływ: `App` → `MainLayout` (nagłówek i `<main>`) → `HomePage` → `Hero`.
Strona nie renderuje własnego nagłówka ani `<main>`, robi to layout.

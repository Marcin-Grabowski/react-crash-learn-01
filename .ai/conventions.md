# Zasady kodu

## Gdzie dać plik

Trzy pytania, w tej kolejności:

1. Używam tego w wielu miejscach i komponent nic nie wie o konkretnej stronie? → `components/ui/`
2. Jest na każdej stronie (nagłówek, stopka)? → `components/layout/`
3. Jest tylko na jednej stronie (np. Hero na stronie głównej)? → `pages/<strona>/`

Komponent trafia do `ui/` dopiero, gdy potrzebuje go **drugie** miejsce. Dlatego `Logo` i `NavLink`
zostają w `layout/header/`, dopóki nie pojawi się np. stopka, która ich użyje.
Nazwa folderu to `components` (bez literówki `componets`).

## Nazwy i eksporty

- Foldery małymi literami (`ui`, `layout`, `home`).
- Plik komponentu w PascalCase, nazwa pliku = nazwa komponentu (`MegaMenu.jsx` eksportuje `MegaMenu`).
- Dane i CSS małymi literami z myślnikiem (`header-data.js`, `hero.css`).
- Zawsze `export default function Nazwa() { ... }`, jeden główny komponent na plik.
  Małe, prywatne pomocniki (np. `ArtIcon`, `MenuItem` w `MegaMenu.jsx`) mogą zostać w tym samym pliku.
- Importy względne. Bez aliasów (`@/`) i bez plików `index.js` re-eksportujących: to świadoma
  decyzja dla prostoty (uczeń widzi, skąd co pochodzi).
- **Wielkość liter w ścieżce importu musi zgadzać się z nazwą pliku na dysku.** macOS jej nie
  rozróżnia, więc build przejdzie lokalnie i padnie na Linuxie albo Vercelu.
- Nie zmieniaj wielkości liter samej nazwy pliku „w miejscu” na macOS. Przenieś plik od razu pod nową nazwą.

## Props

- Dane i teksty przekazuj propsami z wartościami domyślnymi, np. `items = navItems`, żeby komponent
  działał bez propsów i dał się użyć z inną treścią.
- Funkcje od rodzica nazywaj `onX` (`onClick`, `onNavigate`). Stan, który steruje kilkoma dziećmi,
  trzymaj w rodzicu i dawaj dzieciom funkcje (np. `closeMenu`).
- Nie dodawaj propsa dla wartości, która jest wszędzie taka sama. Zostaje w komponencie.
- Bez PropTypes (projekt ich nie używa). Listę propsów opisz komentarzem nad komponentem.

## Tailwind

- Klasy zapisuj w całości (`'bg-cat-web text-cat-web-foreground'`). Tailwind nie widzi klas składanych
  z kawałków, np. `` `bg-${tone}` ``.
- Jeśli wartość z Figmy jest taka sama jak domyślna w Tailwindzie, użyj domyślnej klasy
  (`rounded`, `rounded-2xl`, `text-base`, `max-w-7xl`) i nie dodawaj własnej wartości.
- Kolory tylko przez tokeny (`bg-primary`, `text-foreground`). Żadnych hexów w JSX.
  Nowy token: dopisz zmienną w `:root` w `src/styles/index.css` i mapowanie w `tailwind.config.js`.
- `Hero` używa zwykłego CSS (`hero.css`). To historyczny wybór: nie przepisuj na Tailwind bez prośby.

## Dostępność i zachowanie

- Przycisk rozwijający menu: `aria-expanded`, `aria-controls`. Escape zamyka menu i wraca fokusem na przycisk.
- Fokus: `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`.
- Ikony dekoracyjne mają `aria-hidden` (robi to komponent `Icon`).
- Menu otwierają się na hover tylko dla myszy (`pointerType === 'mouse'`). Dotyk i klawiatura działają przez klik / Enter / Spację.

## Komentarze

Po polsku, krótkie, o tym **dlaczego** (projekt edukacyjny). Nie opisuj tego, co widać z samego kodu.

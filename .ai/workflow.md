# Jak pracować

## Z właścicielem projektu

- Właściciel uczy się Reacta i pisze po polsku. Odpowiadaj po polsku, prosto, i tłumacz **dlaczego**.
- Opieraj wyjaśnienia na jego plikach (konkretne nazwy i ścieżki), a nie na ogólnikach.
- Rób małe zmiany, jedna rzecz naraz. Nie refaktoruj ponad prośbę.
- Na końcu napisz wprost, co zrobiłeś **ponad** to, o co prosił (nowy plik, zmiana nazwy), i z jakiego powodu.
- Jeśli coś jest założeniem, a nie faktem (np. brak w Figmie), powiedz to.

## Usuwanie i przenoszenie plików

Katalog nie jest repozytorium git, więc usunięcia nie da się cofnąć.

1. Sprawdź, że nic nie importuje pliku (wyszukaj jego nazwę w `src` i `index.html`).
2. Zrób kopię zapasową (np. w katalogu tymczasowym) przed przenoszeniem lub usuwaniem.
3. Wypisz właścicielowi każdy usunięty plik i gdzie jest kopia.

## Zanim napiszesz „gotowe”

1. `npm run lint` bez błędów.
2. `npm run build` przechodzi.
3. Importy mają poprawną wielkość liter (patrz [conventions.md](conventions.md)).
4. Sprawdź w przeglądarce na `http://localhost:3000`: strona się renderuje, konsola jest czysta,
   a dla zmian w menu przejedź myszą po Kursy i Rekrutacja.
5. Serwer deweloperski właściciela może już działać na porcie 3000. Użyj go i **nie zatrzymuj**.
   Podczas przenoszenia plików może chwilowo pokazać błąd, więc oceniaj po pełnym odświeżeniu.

## Porządek

- Pliki testowe i robocze trzymaj poza projektem (katalog tymczasowy), a po sobie sprzątaj.
- `.playwright-mcp/` i `.impeccable/` generują narzędzia. To nie jest kod projektu.

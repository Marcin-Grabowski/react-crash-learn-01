# .ai – wspólne zasady dla narzędzi AI

Jedno źródło prawdy o tym, jak pracować w tym projekcie. Czyta je każde narzędzie
(Claude Code, Codex, inne). Zasady zmieniasz **tylko tutaj** – nigdzie indziej ich nie kopiujemy.

| Plik | Co zawiera |
|---|---|
| [project.md](project.md) | stack, polecenia, struktura folderów |
| [conventions.md](conventions.md) | zasady kodu: foldery, nazwy, props, Tailwind, dostępność |
| [design.md](design.md) | Figma, tokeny, ikony, logo, czego nie zmieniać |
| [workflow.md](workflow.md) | jak pracować z właścicielem projektu i jak weryfikować zmiany |

## Jak narzędzia to wczytują

- **Claude Code:** `CLAUDE.md` w katalogu głównym importuje pliki stąd (`@.ai/...`).
  Folder `.claude/` służy na ustawienia Claude Code.
- **Codex:** `AGENTS.md` w katalogu głównym odsyła tutaj. Folder `.codex/` służy na ustawienia Codexa.
- **Nowe narzędzie:** dodaj mu mały plik-wskaźnik, który odsyła do `.ai/`. Nie kopiuj zasad.

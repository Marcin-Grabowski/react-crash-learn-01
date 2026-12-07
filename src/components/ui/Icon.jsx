// Ikona z Google Material Symbols (Rounded) – czcionka jest ładowana w index.html.
// name = nazwa ikony ze strony fonts.google.com/icons, size = rozmiar w px (domyślnie 24).
// Kolor ikony = kolor tekstu rodzica (np. text-primary).
export default function Icon({ name, size = 24, className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`material-symbols-rounded inline-block size-[1em] shrink-0 select-none overflow-hidden ${className}`}
      style={{ fontSize: size }}
    >
      {name}
    </span>
  )
}

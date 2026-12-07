// Główny przycisk (Figma: button / primary / light): 48 px wysokości, magenta,
// hover i wciśnięcie ciemniejsze, fokus = obwódka teal 2 px w odstępie 2 px.
export default function CtaButton({ href = '#', onClick, children }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-3 text-base text-primary-foreground shadow hover:bg-primary-hover active:bg-primary-active focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {children}
    </a>
  )
}

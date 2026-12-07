// Zwykły link menu (Figma: "Header / Navigation link").
// default: czarny tekst, hover: magenta, focus: obwódka 2 px,
// current (prop `current`): bieżąca strona – magenta + podkreślenie i aria-current="page".
export default function NavLink({ href = '#', current = false, onClick, children }) {
  return (
    <a
      href={href}
      aria-current={current ? 'page' : undefined}
      onClick={onClick}
      className={`flex items-center gap-1 rounded py-3 text-base ${
        current ? 'text-primary-hover underline' : 'text-foreground'
      } hover:text-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
    >
      {children}
    </a>
  )
}

import NavLink from './NavLink'

// Figma: "Header / Dropdown" – mały panel pod linkiem "Rekrutacja".
// Od 1024 px zaczepiony do swojego li (ma wtedy `relative`): 16 px na lewo od linku i 24 px pod nim.
// Na węższych ekranach li nie jest `relative`, więc panel rozciąga się na szerokość nagłówka.
export default function DropdownMenu({ id, menu, onNavigate }) {
  return (
    <div
      id={id}
      className="absolute inset-x-4 top-full z-50 mt-2 flex flex-col items-center rounded-2xl bg-popover p-6 sm:inset-x-10 lg:inset-x-auto lg:-left-4 lg:mt-6 lg:max-w-[1312px]"
    >
      <div className="flex w-[411px] max-w-full flex-col gap-4">
        <p className="w-full text-base text-foreground">{menu.title}</p>
        <ul className="flex w-full flex-col">
          {menu.links.map((link) => (
            <li key={link.label}>
              <NavLink href={link.href} onClick={onNavigate}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import Icon from '../../ui/Icon'
import CtaButton from '../../ui/CtaButton'
import Logo from './Logo'
import NavLink from './NavLink'
import MegaMenu from './MegaMenu'
import DropdownMenu from './DropdownMenu'
import { navItems, menus as defaultMenus, headerCta } from './header-data'

// Figma: "Header" (Desktop) – stan zamknięty i stan z otwartym menu.
//
// Props (wszystkie opcjonalne – bez nich nagłówek pokazuje dane z header-data.js):
//   items        pozycje menu (link albo przycisk rozwijający menu)
//   menus        zawartość rozwijanych menu; klucz łączy je z `menu` w items
//   cta          przycisk po prawej: { label, href }
//   currentHref  adres bieżącej strony – link o takim href dostaje stan "current"
//   closeDelay   ms od zjechania myszą do zamknięcia menu. Opóźnienie pozwala przejechać
//                z linku do panelu przez odstęp między nimi, bez zamykania menu po drodze.
export default function Header({
  items = navItems,
  menus = defaultMenus,
  cta = headerCta,
  currentHref = null,
  closeDelay = 150,
}) {
  // Które menu jest otwarte: null albo klucz z `menus` (np. "kursy")
  const [openMenu, setOpenMenu] = useState(null)
  const headerRef = useRef(null)
  const triggerRefs = useRef({})
  const closeTimer = useRef(null)
  const lastPointerType = useRef('mouse')

  const showMenu = (key) => {
    clearTimeout(closeTimer.current)
    setOpenMenu(key)
  }
  const closeMenu = () => {
    clearTimeout(closeTimer.current)
    setOpenMenu(null)
  }
  const closeMenuSoon = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpenMenu(null), closeDelay)
  }

  // Menu otwiera się po najechaniu MYSZĄ. Na ekranie dotykowym i z klawiatury nie ma hovera,
  // więc tam działa klik / Enter / Spacja (dlatego sprawdzamy pointerType).
  const handlePointerEnter = (event, key) => {
    if (event.pointerType === 'mouse') showMenu(key)
  }
  const handlePointerLeave = (event) => {
    if (event.pointerType === 'mouse') closeMenuSoon()
  }
  const handleTriggerClick = (event, key, isOpen) => {
    // Mysz: menu otworzyło już najechanie, więc klik zostawia je otwarte (nie zamyka).
    const clickedWithMouse = event.detail > 0 && lastPointerType.current === 'mouse'
    if (clickedWithMouse || !isOpen) showMenu(key)
    else closeMenu()
  }

  // Sprzątanie timera, gdyby komponent zniknął w trakcie odliczania
  useEffect(() => () => clearTimeout(closeTimer.current), [])

  // Gdy menu jest otwarte: klik albo fokus poza nagłówkiem zamyka je, Escape też
  // (i wraca fokusem na przycisk, który je otworzył).
  useEffect(() => {
    if (!openMenu) return

    const closeWhenOutside = (event) => {
      if (!headerRef.current.contains(event.target)) setOpenMenu(null)
    }
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        triggerRefs.current[openMenu]?.focus()
      }
    }

    document.addEventListener('pointerdown', closeWhenOutside)
    document.addEventListener('focusin', closeWhenOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeWhenOutside)
      document.removeEventListener('focusin', closeWhenOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [openMenu])

  return (
    <header ref={headerRef} className="relative z-50 bg-background">
      <div className="flex min-h-20 justify-center px-4 py-4 sm:px-10 xl:px-20">
        <nav
          aria-label="Nawigacja główna"
          className="flex w-full max-w-7xl flex-wrap items-center gap-x-12 gap-y-2"
        >
          <Logo onClick={closeMenu} />

          {/* Na wąskich ekranach linki zjeżdżają pod logo, od 1024 px są w jednym rzędzie */}
          <ul className="order-last flex w-full flex-wrap items-center gap-x-6 lg:order-none lg:w-auto">
            {items.map((item) => {
              if (!item.menu) {
                return (
                  <li key={item.label}>
                    <NavLink
                      href={item.href}
                      current={item.href === currentHref}
                      onClick={closeMenu}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                )
              }

              const menu = menus[item.menu]
              const isMega = menu.type === 'mega'
              const isOpen = openMenu === item.menu
              const panelId = `menu-${item.menu}`

              return (
                // Mega menu jest zaczepione do całego nagłówka. Dropdown do swojego li (od 1024 px).
                // Panel jest wewnątrz li, więc najechanie na panel też liczy się jako najechanie na li.
                <li
                  key={item.label}
                  className={isMega ? '' : 'lg:relative'}
                  onPointerEnter={(event) => handlePointerEnter(event, item.menu)}
                  onPointerLeave={handlePointerLeave}
                >
                  <button
                    ref={(element) => {
                      triggerRefs.current[item.menu] = element
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onPointerDown={(event) => {
                      lastPointerType.current = event.pointerType
                    }}
                    onClick={(event) => handleTriggerClick(event, item.menu, isOpen)}
                    className={`flex items-center gap-1 rounded py-3 text-base hover:text-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${isOpen
                      ? isMega
                        ? 'font-medium text-primary-hover'
                        : 'text-primary-hover'
                      : 'text-foreground'
                      }`}
                  >
                    {item.label}
                    {/* Strzałka w górę, gdy menu jest otwarte (najechanie otwiera menu, więc też) */}
                    <Icon name={isOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} />
                  </button>

                  {isOpen &&
                    (isMega ? (
                      <MegaMenu id={panelId} menu={menu} onNavigate={closeMenu} />
                    ) : (
                      <DropdownMenu id={panelId} menu={menu} onNavigate={closeMenu} />
                    ))}
                </li>
              )
            })}
          </ul>

          <div className="ml-auto">
            <CtaButton href={cta.href} onClick={closeMenu}>
              {cta.label}
            </CtaButton>
          </div>
        </nav>
      </div>
    </header>
  )
}

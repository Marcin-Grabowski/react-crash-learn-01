import Icon from '../../ui/Icon'
import CtaButton from '../../ui/CtaButton'

// Kafelek z ikoną (Figma: Art-icon). Każda kategoria ma swoją parę kolorów.
// Klasy muszą być zapisane w całości – Tailwind nie widzi klas składanych z kawałków.
const tones = {
  '3d': { tile: 'bg-cat-3d text-cat-3d-foreground', iconSize: 24 },
  web: { tile: 'bg-cat-web text-cat-web-foreground', iconSize: 24 },
  dtp: { tile: 'bg-cat-dtp text-cat-dtp-foreground', iconSize: 24 },
  marketing: { tile: 'bg-cat-marketing text-cat-marketing-foreground', iconSize: 24 },
  brand: { tile: 'bg-primary-soft text-primary', iconSize: 32 },
}

function ArtIcon({ tone, icon }) {
  const { tile, iconSize } = tones[tone]
  return (
    <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${tile}`}>
      <Icon name={icon} size={iconSize} />
    </span>
  )
}

// Figma: "Header / Menu item" – hover: szare tło i zaokrąglenie 16 px.
function MenuItem({ item, onNavigate }) {
  return (
    <a
      href={item.href}
      onClick={onNavigate}
      className="flex items-start gap-2 rounded-2xl px-3 py-4 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <ArtIcon tone={item.tone} icon={item.icon} />
      <span className="flex min-w-0 flex-1 flex-col justify-center gap-1">
        <span className="text-base font-semibold text-foreground">{item.title}</span>
        <span className="text-sm text-muted-foreground">{item.description}</span>
      </span>
    </a>
  )
}

// Figma: "Header / Mega menu" – panel na całą szerokość treści (1280 px) pod nagłówkiem.
// Wiersz CTA na dole pokazuje komunikat i przycisk.
export default function MegaMenu({ id, menu, onNavigate }) {
  return (
    <div
      id={id}
      className="pointer-events-none absolute inset-x-0 top-full z-50 mt-2 flex justify-center px-4 sm:px-10 xl:px-20"
    >
      {/* Wrapper obejmuje całą szerokość, ale reaguje na mysz tylko sam biały panel */}
      <div className="pointer-events-auto flex w-full max-w-7xl flex-col rounded-2xl bg-popover">
        <div className="flex flex-col gap-4 p-6 lg:flex-row">
          {menu.sections.map((section, index) => (
            <section
              key={section.title}
              className={
                index === 0
                  ? 'flex min-w-0 flex-1 flex-col gap-4'
                  : 'flex flex-col gap-4 lg:w-[411px] lg:shrink-0'
              }
            >
              <p className="text-xs font-medium text-foreground">{section.title}</p>
              <div
                className={
                  section.columns === 2 ? 'grid gap-4 md:grid-cols-2' : 'flex flex-col gap-4'
                }
              >
                {section.items.map((item) => (
                  <MenuItem key={item.title} item={item} onNavigate={onNavigate} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="px-6 py-4">
          <div className="flex min-h-20 flex-wrap items-center justify-between gap-4 rounded-2xl px-3 py-4">
            <div className="flex min-w-0 flex-1 items-center gap-4">
              <ArtIcon tone="brand" icon="globe" />
              <p className="flex-1 text-base font-semibold text-foreground">{menu.cta.text}</p>
            </div>
            <CtaButton href={menu.cta.href} onClick={onNavigate}>
              {menu.cta.label}
            </CtaButton>
          </div>
        </div>
      </div>
    </div>
  )
}

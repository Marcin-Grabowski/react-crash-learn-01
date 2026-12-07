// Treść nagłówka. Zmieniasz tu teksty i linki, bez dotykania komponentów.

// Zawartość rozwijanych menu. Klucz (np. "kursy") łączy menu z pozycją w navItems.
export const menus = {
  // Kursy: duży panel pod całym nagłówkiem (mega menu)
  kursy: {
    type: 'mega',
    sections: [
      {
        title: 'Kursy roczne',
        columns: 2,
        items: [
          {
            title: 'Grafika 3D',
            description: 'Modelowanie, animacja, wizualizacje',
            icon: 'alarm',
            tone: '3d',
            href: '#',
          },
          {
            title: 'Web Designer UI/UX',
            description: 'Badania UX, Figma, strony www',
            icon: 'alarm',
            tone: 'web',
            href: '#',
          },
          {
            title: 'Grafika DTP',
            description: 'Skład i przygotowanie do druku',
            icon: 'alarm',
            tone: 'dtp',
            href: '#',
          },
          {
            title: 'Graphic Designer',
            description: 'Identyfikacja i reklama',
            icon: 'alarm',
            tone: 'marketing',
            href: '#',
          },
        ],
      },
      {
        title: 'Kursy krótkie',
        items: [
          {
            title: 'Katalog kursów',
            description: '30 kursów',
            icon: 'globe',
            tone: 'brand',
            href: '#',
          },
          {
            title: 'Blender 3D od podstaw',
            description: 'Najbliższy kurs, start 18.07.2026',
            icon: 'globe',
            tone: 'brand',
            href: '#',
          },
        ],
      },
    ],
    cta: {
      text: 'Nabór na kursy roczne 2026/2027 trwa. Nie wiesz, który kierunek wybrać? Zapytaj sekretariat.',
      label: 'Zapytaj o kurs',
      href: '#',
    },
  },

  // Rekrutacja: mały panel pod linkiem
  rekrutacja: {
    type: 'dropdown',
    title: 'Zapisy',
    links: [
      { label: 'Rekrutacja', href: '#' },
      { label: 'Dofinansowanie', href: '#' },
    ],
  },
}

// Linki w nagłówku. Pozycja z polem `menu` otwiera rozwijane menu, pozostałe to zwykłe linki.
export const navItems = [
  { label: 'Kursy', menu: 'kursy' },
  { label: 'Rekrutacja', menu: 'rekrutacja' },
  { label: 'Dla firm', href: '#' },
  { label: 'O nas', href: '#' },
  { label: 'Blog', href: '#' },
  { label: 'Kontakt', href: '#' },
]

export const headerCta = { label: 'Zapytaj o kurs', href: '#' }

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Inter – czcionka z projektu w Figmie (ładowana w src/main.jsx)
        sans: ['Inter', 'sans-serif'],
      },
      gridTemplateColumns: {
        '70/30': '70% 28%',
      },
      // Kolory biorą wartości ze zmiennych :root w src/styles/index.css
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        popover: 'var(--popover)',
        ring: 'var(--ring)',
        primary: {
          DEFAULT: 'var(--primary)',
          hover: 'var(--primary-hover)',
          active: 'var(--primary-active)',
          foreground: 'var(--primary-foreground)',
          soft: 'var(--primary-soft)',
        },
        cat: {
          '3d': 'var(--cat-3d)',
          '3d-foreground': 'var(--cat-3d-foreground)',
          web: 'var(--cat-web)',
          'web-foreground': 'var(--cat-web-foreground)',
          dtp: 'var(--cat-dtp)',
          'dtp-foreground': 'var(--cat-dtp-foreground)',
          marketing: 'var(--cat-marketing)',
          'marketing-foreground': 'var(--cat-marketing-foreground)',
        },
      },
    },
  },
  plugins: [],
}

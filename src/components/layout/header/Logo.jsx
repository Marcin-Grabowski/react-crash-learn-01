import magenta from '../../../assets/logo/magenta.svg'
import lime from '../../../assets/logo/lime.svg'
import cyan from '../../../assets/logo/cyan.svg'
import text from '../../../assets/logo/text.svg'

// Logo złożone z 4 plików SVG z Figmy. Pozycje to procentowe odsunięcia (inset)
// od krawędzi ramki 160,8 × 48 px – tak jak w projekcie.
const parts = [
  { src: magenta, position: 'inset-[1.67%_84.42%_46.91%_0.45%]' },
  { src: lime, position: 'inset-[29.82%_69.28%_26.97%_17.33%]' },
  { src: cyan, position: 'inset-[62%_83.11%_1.32%_6.32%]' },
  { src: text, position: 'inset-[14.68%_0.39%_14.1%_35.65%]' },
]

export default function Logo({ onClick }) {
  return (
    <a
      href="/"
      onClick={onClick}
      aria-label="Publishing School – strona główna"
      className="relative block h-12 w-[160.8px] shrink-0 overflow-clip rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {parts.map(({ src, position }) => (
        <span key={src} className={`absolute ${position}`}>
          <img src={src} alt="" className="absolute inset-0 block size-full max-w-none" />
        </span>
      ))}
    </a>
  )
}

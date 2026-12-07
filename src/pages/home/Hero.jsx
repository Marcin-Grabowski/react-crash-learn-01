import './hero.css'

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-container">
        {/* Lewa kolumna: nagłówek + 2 akapity */}
        <div>
          <h1 className="hero-title">Nauka Reacta zaczyna się od małych kroków</h1>
          <p className="hero-text">
            Lorem ipsum po polsku nie istnieje, więc ten tekst jest tylko
            zapychaczem. Zmień go, usuń albo dopisz kolejne zdania i zobacz,
            jak strona reaguje na każdą zmianę w kodzie.
          </p>
          <p className="hero-text">
            Szybki pies przeskoczył leniwego kota, a mały komponent zamienił
            się w całą sekcję strony. Dzięki takim ćwiczeniom łatwiej
            zrozumieć, jak działa JSX, style i układ kolumn.
          </p>
        </div>

        {/* Prawa kolumna: ramka z zaokrągleniem 48px */}
        <div className="hero-box">Tu możesz wstawić obrazek albo własny tekst</div>
      </div>
    </section>
  )
}

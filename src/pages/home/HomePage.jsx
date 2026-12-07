import Hero from './Hero'

// Strona główna: składa się z sekcji, które są tylko tutaj (np. Hero).
// Nagłówek i <main> dokłada MainLayout, więc strona ich nie powtarza.
export default function HomePage() {
  return <Hero />
}

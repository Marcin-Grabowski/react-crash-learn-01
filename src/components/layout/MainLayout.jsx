import Header from './header/Header'

// Wspólny szkielet każdej strony: nagłówek na górze, treść strony w <main>.
// `children` to treść konkretnej strony, np. <HomePage />.
export default function MainLayout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  )
}

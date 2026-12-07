import { Outlet } from 'react-router'
import { Footer } from './Footer'
import { Header } from './Header'
import { LoadingScreen } from './LoadingScreen'
import { ScrollManager } from './ScrollManager'

export function Layout() {
  return (
    <>
      <LoadingScreen />
      <a
        href="#main"
        className="absolute -top-16 left-4 z-60 bg-acid px-3.5 py-2.5 label text-ink no-underline focus:top-4"
      >
        Lewati ke konten
      </a>
      <ScrollManager />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

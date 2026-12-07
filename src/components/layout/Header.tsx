import clsx from 'clsx'
import { useEffect } from 'react'
import { NavLink } from 'react-router'
import { MenuIcon, SocialIcon } from '@/components/ui/Icons'
import { LINKS } from '@/data/links'
import { NAV_ITEMS } from '@/data/nav'
import { useUiStore } from '@/store/useUiStore'
import { Brand } from './Brand'

export function Header() {
  const navOpen = useUiStore((s) => s.navOpen)
  const toggleNav = useUiStore((s) => s.toggleNav)
  const closeNav = useUiStore((s) => s.closeNav)

  useEffect(() => {
    if (!navOpen) return
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeNav()
    }
    window.addEventListener('keydown', onEscape)
    return () => window.removeEventListener('keydown', onEscape)
  }, [navOpen, closeNav])

  return (
    // Stacked above <main>: the hero headline's inline hit box reaches up into the nav.
    <header className="relative z-10">
      <div className="container-site">
        <div className="grid grid-cols-[1fr_auto_auto] items-center gap-2 border-b border-ln py-3 label sm:gap-3 md:grid-cols-[1fr_auto] md:py-4.5 lg:grid-cols-4">
          <Brand onClick={closeNav} />
          <span className="hidden lg:block">
            Komunitas belajar
            <br />
            Software engineering
          </span>
          <span className="hidden lg:block">
            Berbasis di
            <br />
            Indonesia
          </span>
          <span className="text-right">
            <a
              href={LINKS.discord}
              className="inline-flex min-h-11 nudge items-center gap-2 bg-acid px-3 text-ink no-underline sm:px-3.5"
            >
              <SocialIcon name="discord" />
              <span className="hidden xs:inline">Discord ↗</span>
              <span className="sr-only xs:hidden">Discord</span>
            </a>
          </span>
          <button
            type="button"
            onClick={toggleNav}
            aria-expanded={navOpen}
            aria-controls="site-nav"
            aria-label={navOpen ? 'Tutup menu' : 'Buka menu'}
            className="grid size-11 cursor-pointer place-items-center border border-ln bg-transparent text-cr md:hidden"
          >
            <MenuIcon open={navOpen} />
          </button>
        </div>

        <nav
          id="site-nav"
          aria-label="Navigasi utama"
          className={clsx(
            'flex-col border-b border-ln py-1 label md:flex md:flex-row md:flex-wrap md:gap-x-5.5 md:gap-y-0.5 md:border-b-0 md:pt-1.5 md:pb-3.5',
            navOpen ? 'flex' : 'hidden',
          )}
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              onClick={closeNav}
              className={({ isActive }) =>
                clsx(
                  'block border-b border-ln py-3.5 text-sm no-underline last:border-b-0 hover:text-ac md:inline-block md:border-b-0 md:py-2.5 md:text-[13px]',
                  isActive && 'text-ac underline decoration-2 underline-offset-6',
                )
              }
            >
              ↘ {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

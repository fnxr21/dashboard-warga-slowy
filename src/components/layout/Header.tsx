import { Link, NavLink } from 'react-router'
import { Logo, SocialIcon } from '@/components/Icons'
import { LINKS } from '@/data/links'
import { NAV_ITEMS, ROUTES } from '@/data/nav'

export function Header() {
  return (
    <header className="site-head">
      <div className="wrap">
        <div className="top mono">
          <Link className="brand" to={ROUTES.home}>
            <Logo />
            Warga Slowy
          </Link>
          <span className="hide">
            Komunitas belajar
            <br />
            Software engineering
          </span>
          <span className="hide">
            Berbasis di
            <br />
            Indonesia
          </span>
          <span className="r">
            <a className="dcb" href={LINKS.discord}>
              <SocialIcon name="discord" />
              <span>Discord ↗</span>
            </a>
          </span>
        </div>
        <nav className="navl mono" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end>
              ↘ {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

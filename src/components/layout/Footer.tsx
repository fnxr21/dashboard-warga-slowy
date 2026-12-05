import { Link } from 'react-router'
import { Logo, SocialIcon } from '@/components/Icons'
import { LINKS, SOCIALS } from '@/data/links'
import { ROUTES } from '@/data/nav'

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Link className="brand" to={ROUTES.home}>
              <Logo />
              Warga Slowy
            </Link>
            <p className="mu foot-about">
              Ruang belajar pemrograman yang santai, gratis, dan terbuka untuk penonton kanal Arfy
              Slowy. Pelan-pelan, asal paham.
            </p>
            <div className="soc">
              {SOCIALS.map(({ key, label }) => (
                <a key={key} href={LINKS[key]} aria-label={label} title={label}>
                  <SocialIcon name={key} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3>Jelajahi</h3>
            <ul>
              <li>
                <Link to={ROUTES.tentang}>Tentang kami</Link>
              </li>
              <li>
                <Link to={ROUTES.materi}>Materi</Link>
              </li>
              <li>
                <Link to={ROUTES.komunitas}>Komunitas</Link>
              </li>
              <li>
                <a href={LINKS.discord}>Discord</a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Ikut berkontribusi</h3>
            <ul>
              <li>
                <Link to={ROUTES.kontribusi}>Cara kontribusi</Link>
              </li>
              <li>
                <a href={LINKS.github}>Repositori</a>
              </li>
              <li>
                <Link to={`${ROUTES.kontribusi}#pedoman`}>Pedoman komunitas</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Bantuan</h3>
            <ul>
              <li>
                <Link to={ROUTES.faq}>FAQ</Link>
              </li>
              <li>
                <Link to={`${ROUTES.faq}#kontak`}>Kontak</Link>
              </li>
              <li>
                <a href={LINKS.portfolio}>Portofolio Arfy</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="fbar mono">
          <span>© {new Date().getFullYear()} Warga Slowy</span>
          <span>Belajar. Ngoprek. Bareng.</span>
          <span>
            Terima kasih sudah scroll <span className="g">■</span>
          </span>
        </div>
      </div>
    </footer>
  )
}

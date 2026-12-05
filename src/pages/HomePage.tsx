import { Link } from 'react-router'
import { ProcessSteps } from '@/components/ProcessSteps'
import { RepoRow } from '@/components/RepoRow'
import { Stamp } from '@/components/Stamp'
import { TopicMap } from '@/components/TopicMap'
import { LINKS } from '@/data/links'
import { ROUTES } from '@/data/nav'
import { REPOS } from '@/data/repos'
import { STACK } from '@/data/stack'
import '@/styles/pages/home.css'

const PREVIEW_COUNT = 4

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <h1 className="big">
              Warga<span className="g">Slowy</span>
            </h1>
            <div className="port">
              KOMUNITAS{' '}
              <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
                <path d="M6 24L24 6M10 6h14v14" stroke="currentColor" strokeWidth="4" fill="none" />
              </svg>
            </div>
            <p className="mu lede">
              Rumah bagi penonton dan pembelajar kanal <strong>Arfy Slowy</strong>, software
              engineer yang mengajar pemrograman dari Python sampai Assembly. Pelan-pelan, asal
              paham.
            </p>
            <div className="btns">
              <Link className="btn ac" to={ROUTES.materi}>
                Mulai belajar ↗
              </Link>
              <a className="btn" href={LINKS.discord}>
                Gabung Discord
              </a>
              <Link className="btn" to={ROUTES.tentang}>
                Kenalan dulu
              </Link>
            </div>
          </div>

          <div className="side">
            <HeroDisc />
            <div className="mono id">ID: WS/2026/12</div>
            <IntroCard />
          </div>
        </div>
      </section>

      <section className="two sec">
        <div className="wrap">
          <div className="mat">
            <div className="hd">
              <h2>Materi terpilih</h2>
            </div>
            <div>
              {REPOS.slice(0, PREVIEW_COUNT).map((repo, index) => (
                <RepoRow key={repo.name} repo={repo} index={index} />
              ))}
            </div>
            <div className="all mono">
              <Link to={ROUTES.materi}>Lihat semua materi</Link>
              <span className="g">+</span>
            </div>
          </div>
          <div className="proc">
            <div className="hd">
              <h2>Catatan proses</h2>
            </div>
            <ProcessSteps />
          </div>
        </div>
      </section>

      <section className="trio sec">
        <div className="wrap">
          <TopicMap />
          <div className="qt">
            <div className="q">
              <p>“Pelan-pelan, asal paham.”</p>
            </div>
            <div className="t">
              <h3>Stack</h3>
              <ul>
                {STACK.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <span className="ast" aria-hidden="true">
                ✱
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="cta sec">
        <div className="wrap">
          <h2 className="big">
            Ayo belajar<span className="g">bareng.</span>
          </h2>
          <Stamp href={LINKS.discord} lines={['Gabung', 'Discord']} />
        </div>
      </section>
    </>
  )
}

function HeroDisc() {
  return (
    <div className="disc">
      <svg viewBox="0 0 400 370" role="img" aria-label="Logo Warga Slowy">
        <defs>
          <filter id="gr">
            <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves={2} result="t" />
            <feColorMatrix in="t" type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="discrete" tableValues="0 0 .35" />
            </feComponentTransfer>
            <feComposite in2="SourceGraphic" operator="in" />
            <feBlend in="SourceGraphic" mode="multiply" />
          </filter>
        </defs>
        <image href="/logo.svg" x="40" y="10" width="340" height="340" filter="url(#gr)" />
        <rect x="14" y="36" width="96" height="20" fill="#e6e1d3" transform="rotate(-8 62 46)" />
        <rect x="318" y="316" width="72" height="18" fill="#e6e1d3" transform="rotate(6 354 325)" />
        <g fill="#e6e1d3">
          <rect x="366" y="40" width="4" height="60" />
          <rect x="374" y="40" width="9" height="60" />
          <rect x="387" y="40" width="3" height="60" />
          <rect x="394" y="40" width="6" height="60" />
        </g>
        <g fill="var(--ac)">
          <rect x="0" y="250" width="34" height="6" />
          <rect x="0" y="262" width="22" height="6" />
        </g>
      </svg>
    </div>
  )
}

function IntroCard() {
  return (
    <div className="card">
      <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true">
        <path d="M2 2l12 12M14 4v10H4" stroke="#0e0e0c" strokeWidth="3" fill="none" />
      </svg>
      <h2>Introduction</h2>
      <p>
        Belajar pemrograman tanpa buru-buru. Kode terbuka, materi gratis, ngoprek sampai ke mesin.
      </p>
      <ul>
        <li>Python · Java · Rust</li>
        <li>Assembly AArch64</li>
        <li>Bootloader & OS</li>
        <li>Linux & Wayland</li>
      </ul>
      <svg className="glb" width="50" height="28" viewBox="0 0 50 28" aria-hidden="true">
        <ellipse cx="25" cy="14" rx="23" ry="12" fill="none" stroke="#0e0e0c" strokeWidth="2" />
        <path
          d="M2 14h46M25 2c-9 7-9 17 0 24M25 2c9 7 9 17 0 24"
          stroke="#0e0e0c"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
    </div>
  )
}

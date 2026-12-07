import { Link } from 'react-router'
import { ProcessSteps } from '@/components/ProcessSteps'
import { Stamp } from '@/components/Stamp'
import { TopicMap } from '@/components/TopicMap'
import { ButtonLink, ButtonRow } from '@/components/ui/ButtonLink'
import { PosterHeading, Section } from '@/components/ui/Section'
import { LINKS } from '@/data/links'
import { ROUTES } from '@/data/nav'
import { STACK } from '@/data/stack'

export default function HomePage() {
  return (
    <>
      <section>
        <div className="container-site grid gap-8 pt-3 pb-11 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          {/* Headline is capped by its own column width (~2.5em for "WARGA") so it never reaches the logo. */}
          <div className="@container">
            <h1 className="headline text-[length:min(clamp(76px,15vw,200px),38cqi)]">
              Warga<span className="block text-ac">Slowy</span>
            </h1>
            <div className="mt-5.5 flex items-center gap-3.5 font-display text-[clamp(24px,3vw,34px)] tracking-[0.06em]">
              KOMUNITAS
              <svg
                className="text-ac"
                width="30"
                height="30"
                viewBox="0 0 30 30"
                aria-hidden="true"
              >
                <path d="M6 24L24 6M10 6h14v14" stroke="currentColor" strokeWidth="4" fill="none" />
              </svg>
            </div>
            <p className="mt-4.5 mb-6 max-w-[32em] text-mu">
              Rumah bagi penonton dan pembelajar kanal{' '}
              <strong className="text-cr">Warga Slowy</strong>, software engineer yang mengajar
              pemrograman dari Python sampai Assembly. Pelan-pelan, asal paham.
            </p>
            <ButtonRow>
              <ButtonLink variant="accent" href={ROUTES.materi}>
                Mulai belajar ↗
              </ButtonLink>
              <ButtonLink href={LINKS.discord}>Gabung Discord</ButtonLink>
              <ButtonLink href={ROUTES.tentang}>Kenalan dulu</ButtonLink>
            </ButtonRow>
          </div>

          {/* Mobile: stacked. Tablet: disc and card side by side. Desktop: one column. */}
          <div className="grid content-start gap-4.5 sm:grid-cols-2 lg:grid-cols-1">
            <HeroDisc />
            <div className="text-right label text-ac sm:order-2 sm:col-span-2 lg:order-1 lg:col-span-1">
              ID: WS/2026/12
            </div>
            <IntroCard className="sm:order-1 lg:order-2" />
          </div>
        </div>
      </section>

      <Section inner="grid gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12">
        <div>
          <PosterHeading>
            Catatan
            <br />
            <span className="text-ac">proses</span>
          </PosterHeading>
          <div className="mt-5 flex justify-between gap-4 label md:max-w-xs">
            <Link to={ROUTES.materi}>Lihat semua materi</Link>
            <span className="text-ac">+</span>
          </div>
        </div>
        <div className="border-t border-ln">
          <ProcessSteps />
        </div>
      </Section>

      <Section inner="grid gap-4 lg:grid-cols-2">
        <TopicMap />
        <div className="grid border border-ln xs:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="flex flex-col justify-center p-6">
            <p className="m-0 font-display text-[clamp(28px,3.4vw,40px)]/[1.05] text-ac uppercase">
              “Pelan-pelan, asal paham.”
            </p>
          </div>
          <div className="relative bg-acid p-5.5 text-ink">
            <h3 className="mt-0 mb-3 font-mono text-base font-bold uppercase">Stack</h3>
            <ul className="m-0 list-none p-0 font-mono text-xs/loose font-bold uppercase">
              {STACK.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <span
              className="absolute right-4.5 bottom-4 font-display text-[40px]/none"
              aria-hidden="true"
            >
              ✱
            </span>
          </div>
        </div>
      </Section>

      <Section inner="grid items-end gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,0.55fr)]">
        <h2 className="headline text-[clamp(54px,9vw,128px)]">
          Ayo belajar<span className="block text-ac">bareng.</span>
        </h2>
        <Stamp href={LINKS.discord} lines={['Gabung', 'Discord']} />
      </Section>
    </>
  )
}

function HeroDisc() {
  return (
    <div className="mx-auto aspect-[1/0.92] w-full max-w-120 lg:max-w-none">
      <svg className="size-full" viewBox="0 0 400 370" role="img" aria-label="Logo Warga Slowy">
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
        <image
          href="/wargaslowy_banner.png"
          x="40"
          y="10"
          width="340"
          height="340"
          filter="url(#gr)"
        />
        <rect
          x="14"
          y="36"
          width="96"
          height="20"
          fill="var(--color-cr)"
          transform="rotate(-8 62 46)"
        />
        <rect
          x="318"
          y="316"
          width="72"
          height="18"
          fill="var(--color-cr)"
          transform="rotate(6 354 325)"
        />
        <g fill="var(--color-cr)">
          <rect x="366" y="40" width="4" height="60" />
          <rect x="374" y="40" width="9" height="60" />
          <rect x="387" y="40" width="3" height="60" />
          <rect x="394" y="40" width="6" height="60" />
        </g>
        <g fill="var(--color-ac)">
          <rect x="0" y="250" width="34" height="6" />
          <rect x="0" y="262" width="22" height="6" />
        </g>
      </svg>
    </div>
  )
}

function IntroCard({ className }: { className?: string }) {
  return (
    <div className={`relative self-start bg-cr p-5.5 text-bk ${className ?? ''}`}>
      <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true">
        <path d="M2 2l12 12M14 4v10H4" stroke="currentColor" strokeWidth="3" fill="none" />
      </svg>
      <h2 className="mt-2.5 mb-2 font-mono text-lg font-bold uppercase">Introduction</h2>
      <p className="mt-0 mb-3.5 font-mono text-[15px]/relaxed">
        Belajar pemrograman tanpa buru-buru. Kode terbuka, materi gratis, ngoprek sampai ke mesin.
      </p>
      <ul className="m-0 list-none p-0 font-mono text-[13px] font-bold uppercase">
        <li>Python · Java · Rust</li>
        <li>Assembly AArch64</li>
        <li>Bootloader & OS</li>
        <li>Linux & Wayland</li>
      </ul>
      <svg
        className="absolute right-5 bottom-5"
        width="50"
        height="28"
        viewBox="0 0 50 28"
        aria-hidden="true"
      >
        <ellipse
          cx="25"
          cy="14"
          rx="23"
          ry="12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M2 14h46M25 2c-9 7-9 17 0 24M25 2c9 7 9 17 0 24"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
    </div>
  )
}

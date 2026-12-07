import { SocialIcon } from '@/components/ui/Icons'
import { SmartLink } from '@/components/ui/SmartLink'
import { LINKS, SOCIALS } from '@/data/links'
import { ROUTES } from '@/data/nav'
import { Brand } from './Brand'

const FOOTER_COLUMNS: ReadonlyArray<{
  title: string
  links: ReadonlyArray<{ label: string; href: string }>
}> = [
  {
    title: 'Jelajahi',
    links: [
      { label: 'Tentang kami', href: ROUTES.tentang },
      { label: 'Materi', href: ROUTES.materi },
      { label: 'Komunitas', href: ROUTES.komunitas },
      { label: 'Discord', href: LINKS.discord },
    ],
  },
  {
    title: 'Ikut berkontribusi',
    links: [
      { label: 'Cara kontribusi', href: ROUTES.kontribusi },
      { label: 'Repositori', href: LINKS.github },
      { label: 'Pedoman komunitas', href: `${ROUTES.kontribusi}#pedoman` },
    ],
  },
  {
    title: 'Bantuan',
    links: [
      { label: 'FAQ', href: ROUTES.faq },
      { label: 'Kontak', href: `${ROUTES.faq}#kontak` },
      { label: 'Portofolio Arfy', href: LINKS.portfolio },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-ln">
      <div className="container-site">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:grid-cols-3 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] lg:gap-7">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Brand />
            <p className="mt-3.5 mb-0 max-w-[26em] text-mu">
              Ruang belajar pemrograman yang santai, gratis, dan terbuka untuk penonton kanal Arfy
              Slowy. Pelan-pelan, asal paham.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SOCIALS.map(({ key, label }) => (
                <a
                  key={key}
                  href={LINKS[key]}
                  aria-label={label}
                  title={label}
                  className="grid size-11 place-items-center border border-ln no-underline hover:border-acid hover:bg-acid hover:text-ink"
                >
                  <SocialIcon name={key} />
                </a>
              ))}
            </div>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="mt-0 mb-3 label text-ac">{col.title}</h3>
              <ul className="m-0 list-none p-0">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <SmartLink
                      href={l.href}
                      className="inline-block py-1.5 text-[15px] no-underline hover:text-ac"
                    >
                      {l.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2.5 border-t border-ln py-4 label sm:flex-row sm:flex-wrap sm:justify-between">
          <span>© {new Date().getFullYear()} Warga Slowy</span>
          <span>Belajar. Ngoprek. Bareng.</span>
          <span>
            Terima kasih sudah scroll <span className="text-ac">■</span>
          </span>
        </div>
      </div>
    </footer>
  )
}

import clsx from 'clsx'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Crumb } from '@/components/ui/Crumb'
import { NumberedList, type NumberedItem } from '@/components/ui/NumberedList'
import { PageTitle } from '@/components/ui/PageTitle'
import { PosterHeading, Section, SectionHeading } from '@/components/ui/Section'
import { LINKS } from '@/data/links'
import { SPLIT_GRID } from '@/lib/layout'

const PLATFORMS = [
  {
    name: 'Discord',
    handle: 'Server Warga Slowy',
    text: 'Tempat utama ngobrol, tanya jawab, dan berbagi progres belajar. Mulai dari sini.',
    href: LINKS.discord,
    hot: true,
  },
  {
    name: 'YouTube',
    handle: '@arfyslowy',
    text: 'Video tutorial dan sesi live belajar bareng.',
    href: LINKS.youtube,
  },
  {
    name: 'Instagram',
    handle: '@arfy.slowy',
    text: 'Kabar harian, cuplikan materi, dan pengumuman.',
    href: LINKS.instagram,
  },
  {
    name: 'Threads',
    handle: '@arfy.slowy',
    text: 'Obrolan singkat seputar ngoding dan ngoprek.',
    href: LINKS.threads,
  },
  {
    name: 'GitHub',
    handle: '/WargaSlowy',
    text: 'Kode sumber semua materi, terbuka untuk kontribusi.',
    href: LINKS.github,
  },
]

const JOIN_STEPS: readonly NumberedItem[] = [
  {
    title: 'Masuk Discord',
    body: (
      <>
        Gabung ke <a href={LINKS.discord}>server Discord Warga Slowy</a>, kenalan, dan tanya apa
        saja di sana.
      </>
    ),
  },
  {
    title: 'Subscribe YouTube',
    body: (
      <>
        Nyalakan notifikasi di <a href={LINKS.youtube}>youtube.com/@arfyslowy</a> untuk video baru
        dan jadwal live.
      </>
    ),
  },
  {
    title: 'Follow Instagram & Threads',
    body: (
      <>
        Ikuti <a href={LINKS.instagram}>@arfy.slowy</a> di Instagram dan{' '}
        <a href={LINKS.threads}>Threads</a> supaya tidak ketinggalan info.
      </>
    ),
  },
  {
    title: 'Star repositori di GitHub',
    body: (
      <>
        Clone materi yang mau kamu pelajari dari <a href={LINKS.github}>github.com/WargaSlowy</a>.
      </>
    ),
  },
  {
    title: 'Ikut live, bawa pertanyaan',
    body: 'Tanya di chat livestream atau kolom komentar video. Tidak ada pertanyaan yang terlalu dasar.',
  },
]

export default function KomunitasPage() {
  return (
    <>
      <PageTitle crumb="Komunitas" title="Cari" accent="warga.">
        Tidak ada pendaftaran. Kamu sudah jadi warga begitu mulai belajar dan ikut ngobrol. Tempat
        kumpul utamanya di Discord.
      </PageTitle>

      <Section>
        <SectionHeading>Tempat nongkrong</SectionHeading>
        {/* 1px gaps over a line-coloured background draw the grid rules without doubled borders. */}
        <div className="grid gap-px border border-ln bg-ln sm:grid-cols-2 xl:grid-cols-5">
          {PLATFORMS.map((p) => (
            <a
              key={p.name}
              href={p.href}
              className={clsx(
                'group @container flex min-h-44 flex-col gap-2.5 p-5 no-underline transition-colors duration-150 sm:min-h-55 sm:p-6',
                p.hot
                  ? 'bg-acid text-ink hover:bg-cr hover:text-bk sm:col-span-2 xl:col-span-1'
                  : 'bg-bk hover:bg-acid hover:text-ink',
              )}
            >
              {/* Scales with the card so the longest name ("Instagram") fits the 5-column row. */}
              <span className="font-display text-[length:min(3rem,21cqi)]/none uppercase">
                {p.name}
              </span>
              <span className="font-mono text-[13px] font-bold uppercase">{p.handle}</span>
              <p
                className={clsx(
                  'mt-auto mb-0 text-[15px]',
                  !p.hot && 'text-mu group-hover:text-ink',
                )}
              >
                {p.text}
              </p>
            </a>
          ))}
        </div>
      </Section>

      <Section inner={SPLIT_GRID}>
        <PosterHeading>
          Cara jadi
          <br />
          <span className="text-ac">warga</span>
        </PosterHeading>
        <NumberedList items={JOIN_STEPS} />
      </Section>

      <Section
        className="bg-acid text-ink"
        inner="grid items-center gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-12"
      >
        {/* "KETINGGALAN" is ~5em wide; capping by the column keeps it out of the paragraph column. */}
        <div className="@container">
          <Crumb accent={false}>Belajar bareng</Crumb>
          <h2 className="headline text-[length:min(clamp(48px,7vw,96px),17cqi)]">
            Ketinggalan
            <br />
            live?
          </h2>
        </div>
        <div>
          <p className="mt-0 mb-5 text-base sm:text-lg">
            Materi setiap sesi livestream dikumpulkan di repositori <code>belajar_bareng</code>{' '}
            dalam bentuk notebook. Buka, jalankan, dan susul dengan santai.
          </p>
          <ButtonLink variant="ink" href={`${LINKS.github}/belajar_bareng`}>
            Buka belajar_bareng ↗
          </ButtonLink>
        </div>
      </Section>
    </>
  )
}

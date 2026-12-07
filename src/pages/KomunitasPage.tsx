import clsx from 'clsx'
import type { ReactNode } from 'react'
import { PageTitle } from '@/components/PageTitle'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { PosterHeading, Section, SectionHeading } from '@/components/ui/Section'
import { LINKS } from '@/data/links'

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

const JOIN_STEPS: ReadonlyArray<{ title: string; body: ReactNode }> = [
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

      <Section inner="grid gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12">
        <PosterHeading>
          Cara jadi
          <br />
          <span className="text-ac">warga</span>
        </PosterHeading>
        <ol className="num-list">
          {JOIN_STEPS.map((s) => (
            <li key={s.title}>
              <div>
                <h3 className="mt-0 mb-1 font-mono text-[15px] font-bold uppercase">{s.title}</h3>
                <p className="m-0 text-[15px] text-mu">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        className="bg-acid text-ink"
        inner="grid items-center gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
      >
        <div>
          <div className="mb-3 label">↘ Belajar bareng</div>
          <h2 className="headline text-[clamp(48px,7vw,96px)]">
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

import clsx from 'clsx'
import { PageTitle } from '@/components/PageTitle'
import { Stamp } from '@/components/Stamp'
import { ButtonLink, ButtonRow } from '@/components/ui/ButtonLink'
import { PosterHeading, Section, SectionHeading } from '@/components/ui/Section'
import { LINKS } from '@/data/links'
import { ROUTES } from '@/data/nav'

const FACTS = [
  { value: '37', label: 'Repositori publik di GitHub' },
  { value: '0', label: 'Rupiah untuk belajar' },
  { value: '4', label: 'Kanal: Discord, YouTube, Instagram, Threads' },
] as const

const APPROACHES = [
  { title: 'Buru-buru', text: 'Cepat bisa, cepat lupa.' },
  { title: 'Hafalan', text: 'Bisa pakai, tapi tidak tahu kenapa.' },
  { title: 'Slowy', text: 'Pelan, tapi paham sampai ke mesin.' },
] as const

const VALUES = [
  {
    title: 'Misi',
    text: 'Membuat ilmu pemrograman, termasuk topik tingkat rendah yang jarang dibahas dalam bahasa Indonesia, bisa dipelajari siapa saja.',
  },
  {
    title: 'Nilai',
    text: 'Gratis, terbuka, dan ramah pemula. Tidak ada pertanyaan yang terlalu dasar. Pelan-pelan itu bukan kelemahan.',
    highlight: true,
  },
  {
    title: 'Ekosistem',
    text: 'Ngobrol dan tanya jawab di Discord, video di YouTube, kode di GitHub, kabar harian di Instagram dan Threads, plus sesi live untuk belajar bareng.',
  },
]

const CREATOR_LINKS = [
  { label: 'Discord', href: LINKS.discord },
  { label: 'YouTube', href: LINKS.youtube },
  { label: 'Instagram', href: LINKS.instagram },
  { label: 'Threads', href: LINKS.threads },
] as const

export default function TentangPage() {
  return (
    <>
      <PageTitle crumb="Tentang kami" title="Belajar" accent="bareng.">
        Belajar bersama, tumbuh pelan-pelan. Kenalan dengan Warga Slowy: siapa kami, kenapa ada, dan
        apa yang kami pegang.
      </PageTitle>

      <Section inner="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionHeading>Sebenarnya, Warga Slowy itu apa?</SectionHeading>
          <p className="mt-0 mb-4 text-base sm:text-lg">
            Warga Slowy adalah komunitas penonton dan pembelajar kanal YouTube{' '}
            <strong>Arfy Slowy</strong>. Isinya orang-orang yang ingin paham pemrograman sampai ke
            akarnya, bukan sekadar bisa menyalin kode.
          </p>
          <p className="m-0 text-base text-mu sm:text-lg">
            Materinya merentang dari bahasa tingkat tinggi seperti Python dan Java, turun ke Rust,
            lalu sampai ke Assembly AArch64, arsitektur komputer, bootloader, dan sistem operasi.
            Semua kode sumbernya dibagikan terbuka di GitHub.
          </p>
        </div>
        <div className="grid border border-ln sm:grid-cols-3">
          {FACTS.map((f) => (
            <div
              key={f.label}
              className="border-b border-ln p-5 last:border-b-0 sm:border-r sm:border-b-0 sm:p-5.5 sm:last:border-r-0"
            >
              <b className="block font-display text-[clamp(44px,5vw,64px)]/none font-normal text-ac">
                {f.value}
              </b>
              <span className="font-mono text-xs font-bold uppercase">{f.label}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        className="bg-cr text-bk"
        inner="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14"
      >
        <PosterHeading>
          Cerita
          <br />
          nya
        </PosterHeading>
        <div>
          <p className="mt-0 mb-4 max-w-[36em] text-base sm:text-lg">
            Banyak orang belajar pemrograman dengan terburu-buru: kejar framework terbaru, lompat
            dari tutorial ke tutorial, lalu bingung ketika ada yang rusak di level bawah.
          </p>
          <p className="mt-0 mb-4 max-w-[36em] text-base sm:text-lg">
            Warga Slowy mengambil jalan sebaliknya. Pelan-pelan, satu konsep sampai benar-benar
            paham, sambil membongkar cara kerja mesin di balik kode. Karena ketika fondasinya kuat,
            belajar hal baru jadi jauh lebih ringan.
          </p>
          <div className="mt-6 grid border border-bk sm:grid-cols-3">
            {APPROACHES.map((a) => (
              <div
                key={a.title}
                className="border-b border-bk p-4 last:border-b-0 last:bg-bk last:text-cr sm:border-r sm:border-b-0 sm:last:border-r-0"
              >
                <b className="block font-display text-[26px] font-normal uppercase">{a.title}</b>
                <span className="font-mono text-[13px]/normal">{a.text}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section inner="grid items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
        <div className="relative mx-auto grid aspect-square w-full max-w-90 place-items-center bg-ac md:max-w-105">
          <span className="absolute top-4.5 -left-2 -rotate-6 bg-cr px-3.5 py-1.5 label text-bk sm:-left-3">
            Pendiri & pengajar
          </span>
          <TerminalBadge />
        </div>
        <div>
          <div className="mb-3.5 label text-ac">↘ Kreator</div>
          <h2 className="headline text-[clamp(48px,7vw,96px)]">
            Arfy
            <br />
            <span className="text-ac">Slowy</span>
          </h2>
          <div className="mt-3.5 mb-4.5 label text-ac">
            Software engineer · Kreator konten pemrograman
          </div>
          <p className="my-4 max-w-[34em] text-mu">
            Orang di balik kanal YouTube @arfyslowy dan organisasi GitHub WargaSlowy. Lewat video
            tutorial dan sesi live, Arfy mengajak penonton belajar dari dasar sampai ngoprek sistem
            tingkat rendah, dengan semua kode dibagikan terbuka.
          </p>
          <ButtonRow className="mt-5.5">
            <ButtonLink variant="accent" href={LINKS.portfolio}>
              Lihat portofolio ↗
            </ButtonLink>
            {CREATOR_LINKS.map((l) => (
              <ButtonLink key={l.label} href={l.href}>
                {l.label}
              </ButtonLink>
            ))}
          </ButtonRow>
        </div>
      </Section>

      <Section>
        <SectionHeading>Yang kita pegang</SectionHeading>
        <div className="grid gap-4 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <div
              key={v.title}
              className={clsx(
                'flex flex-col gap-2.5 border p-5 sm:p-6',
                v.highlight ? 'border-acid bg-acid text-ink' : 'border-ln',
              )}
            >
              <span
                className={clsx(
                  'font-display text-[56px]/none',
                  v.highlight ? 'text-ink' : 'text-ac',
                )}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="m-0 font-mono text-lg font-bold uppercase">{v.title}</h3>
              <p className={clsx('m-0', v.highlight ? 'text-ink' : 'text-mu')}>{v.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section inner="grid items-end gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,0.55fr)]">
        <div>
          <div className="mb-3.5 label text-ac">↘ Digerakkan oleh komunitas</div>
          <h2 className="headline text-[clamp(54px,9vw,128px)]">
            Kamu juga
            <br />
            <span className="text-ac">bagian.</span>
          </h2>
          <p className="mt-4.5 mb-0 max-w-[34em] text-mu">
            Warga Slowy tumbuh dari orang-orang yang menonton, bertanya, memperbaiki typo, dan
            membagikan materi ke temannya. Setiap kontribusi kecil membuat ruang belajar ini lebih
            baik.
          </p>
        </div>
        <Stamp href={ROUTES.kontribusi} lines={['Ikut', 'kontribusi']} />
      </Section>
    </>
  )
}

function TerminalBadge() {
  const text = { fontFamily: 'Space Mono,monospace', fontSize: 13, fontWeight: 700 }
  return (
    <svg className="h-auto w-[70%]" viewBox="0 0 200 200" aria-hidden="true">
      <rect x="30" y="40" width="140" height="110" fill="var(--color-ink)" />
      <rect x="30" y="40" width="140" height="18" fill="var(--color-steel)" />
      <rect x="38" y="45" width="8" height="8" fill="var(--color-acid)" />
      <rect x="50" y="45" width="8" height="8" fill="var(--color-paper)" />
      <text x="42" y="86" fill="var(--color-acid)" {...text}>
        $ whoami
      </text>
      <text x="42" y="108" fill="var(--color-paper)" {...text}>
        arfy-slowy
      </text>
      <text x="42" y="132" fill="var(--color-acid)" {...text}>
        $ █
      </text>
      <rect x="80" y="150" width="40" height="14" fill="var(--color-ink)" />
      <rect x="56" y="164" width="88" height="8" fill="var(--color-ink)" />
    </svg>
  )
}

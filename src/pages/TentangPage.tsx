import { ButtonLink, ButtonRow } from '@/components/ui/ButtonLink'
import { Crumb } from '@/components/ui/Crumb'
import { CtaSection } from '@/components/ui/CtaSection'
import { NumberCardGrid, type NumberCardItem } from '@/components/ui/NumberCardGrid'
import { PageTitle } from '@/components/ui/PageTitle'
import { PosterHeading, Section, SectionHeading } from '@/components/ui/Section'
import { LINKS } from '@/data/links'
import { ROUTES } from '@/data/nav'
import { ProfileSection } from '@/features/people/ProfileSection'
import { FOUNDER, githubAvatar, MODERATORS, PARTNERS } from '@/features/people/people'

const FOUNDER_PHOTO_SIZE = 460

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

const VALUES: readonly NumberCardItem[] = [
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

      <Section inner="grid items-center gap-10 md:grid-cols-2 lg:gap-14">
        <div className="relative mx-auto grid aspect-square w-full max-w-110 place-items-center bg-ac md:max-w-110">
          <span className="absolute top-4.5 -left-2 -rotate-6 bg-cr px-3.5 py-1.5 label text-bk sm:-left-3">
            Pendiri & pengajar
          </span>
          <FounderMonitor />
        </div>
        <div>
          <Crumb>Kreator</Crumb>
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

      <Section id="moderator">
        <ProfileSection
          title="Moderator"
          description="Warga yang membantu menjaga komunitas tetap ramah dan tertata."
          profiles={MODERATORS}
        />
      </Section>

      <Section id="partner">
        <ProfileSection
          title="Partner komunitas"
          description="Komunitas dan kanal belajar yang menjadi partner Warga Slowy."
          profiles={PARTNERS}
          centered
        />
      </Section>

      <Section>
        <SectionHeading>Yang kita pegang</SectionHeading>
        <NumberCardGrid items={VALUES} />
      </Section>

      <CtaSection
        crumb="Digerakkan oleh komunitas"
        title="Kamu juga"
        accent="bagian."
        stamp={{ href: ROUTES.kontribusi, lines: ['Ikut', 'kontribusi'] }}
      >
        Warga Slowy tumbuh dari orang-orang yang menonton, bertanya, memperbaiki typo, dan
        membagikan materi ke temannya. Setiap kontribusi kecil membuat ruang belajar ini lebih baik.
      </CtaSection>
    </>
  )
}

/** The terminal-monitor illustration with the founder's GitHub photo on its screen. */
function FounderMonitor() {
  return (
    <div className="mt-8 w-[86%]">
      {/* viewBox hugs the monitor (no empty margin), so the width class sets its real size. */}
      <svg className="block h-auto w-full" viewBox="26 36 148 150" role="img">
        <title>{`Foto profil ${FOUNDER.name}`}</title>
        <defs>
          <clipPath id="founder-photo">
            <circle cx="100" cy="107" r="40" />
          </clipPath>
        </defs>
        {/* Monitor body; the ink frame around the screen is the bezel. */}
        <rect x="30" y="40" width="140" height="120" fill="var(--color-ink)" />
        <rect x="37" y="46" width="126" height="12" fill="var(--color-steel)" />
        <rect x="42" y="48" width="8" height="8" fill="var(--color-acid)" />
        <rect x="54" y="48" width="8" height="8" fill="var(--color-paper)" />
        <rect x="37" y="62" width="126" height="90" fill="var(--color-bk2)" />
        {/* The whole GitHub photo, uncropped, inside a circle centred on the screen. */}
        <image
          href={githubAvatar(FOUNDER.avatarUrl, FOUNDER_PHOTO_SIZE)}
          x="60"
          y="67"
          width="80"
          height="80"
          clipPath="url(#founder-photo)"
        />
        <circle cx="100" cy="107" r="40" fill="none" stroke="var(--color-acid)" strokeWidth="2" />
        <rect x="80" y="160" width="40" height="14" fill="var(--color-ink)" />
        <rect x="56" y="174" width="88" height="8" fill="var(--color-ink)" />
      </svg>
    </div>
  )
}

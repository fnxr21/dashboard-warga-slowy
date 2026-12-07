import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { PageTitle } from '@/components/ui/PageTitle'
import { PosterHeading, Section, SectionHeading } from '@/components/ui/Section'
import { LINKS } from '@/data/links'
import { ROUTES } from '@/data/nav'

const FAQS: ReadonlyArray<{ q: string; a: ReactNode }> = [
  {
    q: 'Pemula total, mulai dari mana?',
    a: (
      <>
        Mulai dari <code>tutorial-python</code>. Setelah nyaman, lanjut ke Java atau Rust, baru
        turun ke Assembly dan arsitektur komputer. Urutan lengkapnya ada di halaman{' '}
        <Link to={ROUTES.materi}>Materi</Link>.
      </>
    ),
  },
  {
    q: 'Wajib pakai Linux?',
    a: (
      <>
        Untuk Python, Java, dan Rust tidak. Materi bootloader, container, Assembly AArch64, dan{' '}
        <code>slowy-env</code> paling nyaman di Linux atau mesin virtual.
      </>
    ),
  },
  {
    q: 'Apa itu slowy-env?',
    a: 'Dotfiles desktop Wayland dengan Quickshell yang disusun untuk Warga Slowy, untuk kamu yang ingin merakit desktop Linux sendiri.',
  },
  {
    q: 'Materinya gratis?',
    a: 'Ya. Kode sumber dibagikan terbuka di GitHub WargaSlowy dan videonya bisa ditonton di YouTube.',
  },
  {
    q: 'Perlu daftar untuk jadi warga?',
    a: (
      <>
        Tidak. Cukup mulai belajar, masuk <a href={LINKS.discord}>Discord</a>, ikut live, dan
        ngobrol. Langkah-langkahnya ada di halaman <Link to={ROUTES.komunitas}>Komunitas</Link>.
      </>
    ),
  },
  {
    q: 'Bagaimana cara ikut kontribusi?',
    a: (
      <>
        Fork repositori, buat perubahan, lalu kirim pull request. Panduan lengkap ada di halaman{' '}
        <Link to={ROUTES.kontribusi}>Kontribusi</Link>.
      </>
    ),
  },
]

const CONTACTS = [
  { label: 'Discord', href: LINKS.discord, text: 'discord.gg/2nttUSj63W' },
  { label: 'YouTube', href: LINKS.youtube, text: 'youtube.com/@arfyslowy' },
  { label: 'Instagram', href: LINKS.instagram, text: '@arfy.slowy' },
  { label: 'Threads', href: LINKS.threads, text: '@arfy.slowy' },
  { label: 'GitHub', href: LINKS.github, text: 'github.com/WargaSlowy' },
  { label: 'Portofolio', href: LINKS.portfolio, text: 'slowy-portofolio-website.vercel.app' },
] as const

export default function FaqPage() {
  return (
    <>
      <PageTitle crumb="Bantuan" title="Ada" accent="pertanyaan?">
        Jawaban untuk hal yang paling sering ditanyakan warga baru. Tidak ketemu? Hubungi lewat
        kanal di bawah.
      </PageTitle>

      <Section inner="grid gap-2 md:grid-cols-[minmax(0,0.5fr)_minmax(0,1.5fr)] md:gap-6">
        <SectionHeading>FAQ</SectionHeading>
        <div>
          {FAQS.map(({ q, a }) => (
            <details key={q} className="faq-item">
              <summary>{q}</summary>
              <p className="mt-0 mb-4 text-mu">{a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="kontak" inner="grid items-start gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <PosterHeading>
            Kontak
            <br />
            <span className="text-ac">& sosial</span>
          </PosterHeading>
          <p className="mt-4 mb-0 max-w-[30em] text-mu">
            Cara tercepat bertanya adalah lewat server Discord Warga Slowy. Untuk hal lain, kirim
            pesan atau komentar di media sosial Arfy Slowy.
          </p>
        </div>
        <dl className="m-0 border-t border-ln">
          {CONTACTS.map((c) => (
            <div
              key={c.label}
              className="grid gap-0.5 border-b border-ln py-3.5 xs:grid-cols-[9em_minmax(0,1fr)] xs:gap-3"
            >
              <dt className="font-mono text-[13px] font-bold text-ac uppercase">{c.label}</dt>
              <dd className="m-0">
                <a
                  href={c.href}
                  className="border-b border-ln wrap-anywhere no-underline hover:border-ac hover:text-ac"
                >
                  {c.text}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  )
}

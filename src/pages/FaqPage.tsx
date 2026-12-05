import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { PageTitle } from '@/components/PageTitle'
import { LINKS } from '@/data/links'
import { ROUTES } from '@/data/nav'
import '@/styles/pages/faq.css'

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

      <section className="faq sec">
        <div className="wrap">
          <div className="hd">
            <h2>FAQ</h2>
          </div>
          <div>
            {FAQS.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="ct sec" id="kontak">
        <div className="wrap">
          <div>
            <h2 className="big h2big">
              Kontak
              <br />
              <span className="g">& sosial</span>
            </h2>
            <p className="mu ct-text">
              Cara tercepat bertanya adalah lewat server Discord Warga Slowy. Untuk hal lain, kirim
              pesan atau komentar di media sosial Arfy Slowy.
            </p>
          </div>
          <dl>
            {CONTACTS.map((c) => (
              <div key={c.label}>
                <dt>{c.label}</dt>
                <dd>
                  <a href={c.href}>{c.text}</a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}

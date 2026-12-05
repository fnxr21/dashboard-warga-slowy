import { PageTitle } from '@/components/PageTitle'
import { Stamp } from '@/components/Stamp'
import { LINKS } from '@/data/links'
import { ROUTES } from '@/data/nav'
import '@/styles/pages/tentang.css'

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

      <section className="what sec">
        <div className="wrap">
          <div>
            <div className="hd">
              <h2>Sebenarnya, Warga Slowy itu apa?</h2>
            </div>
            <p>
              Warga Slowy adalah komunitas penonton dan pembelajar kanal YouTube{' '}
              <strong>Arfy Slowy</strong>. Isinya orang-orang yang ingin paham pemrograman sampai ke
              akarnya, bukan sekadar bisa menyalin kode.
            </p>
            <p className="mu">
              Materinya merentang dari bahasa tingkat tinggi seperti Python dan Java, turun ke Rust,
              lalu sampai ke Assembly AArch64, arsitektur komputer, bootloader, dan sistem operasi.
              Semua kode sumbernya dibagikan terbuka di GitHub.
            </p>
          </div>
          <div className="facts">
            {FACTS.map((f) => (
              <div key={f.label}>
                <b>{f.value}</b>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="story sec">
        <div className="wrap">
          <div>
            <h2 className="big h2big">
              Cerita
              <br />
              nya
            </h2>
          </div>
          <div>
            <p>
              Banyak orang belajar pemrograman dengan terburu-buru: kejar framework terbaru, lompat
              dari tutorial ke tutorial, lalu bingung ketika ada yang rusak di level bawah.
            </p>
            <p>
              Warga Slowy mengambil jalan sebaliknya. Pelan-pelan, satu konsep sampai benar-benar
              paham, sambil membongkar cara kerja mesin di balik kode. Karena ketika fondasinya
              kuat, belajar hal baru jadi jauh lebih ringan.
            </p>
            <div className="gap">
              {APPROACHES.map((a) => (
                <div key={a.title}>
                  <b>{a.title}</b>
                  <span>{a.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="who sec">
        <div className="wrap">
          <div className="badge">
            <span className="tape mono">Pendiri & pengajar</span>
            <TerminalBadge />
          </div>
          <div>
            <div className="mono crumb">↘ Kreator</div>
            <h2 className="big">
              Arfy
              <br />
              <span className="g">Slowy</span>
            </h2>
            <div className="mono role">Software engineer · Kreator konten pemrograman</div>
            <p className="mu prose-narrow">
              Orang di balik kanal YouTube @arfyslowy dan organisasi GitHub WargaSlowy. Lewat video
              tutorial dan sesi live, Arfy mengajak penonton belajar dari dasar sampai ngoprek
              sistem tingkat rendah, dengan semua kode dibagikan terbuka.
            </p>
            <div className="btns creator-links">
              <a className="btn ac" href={LINKS.portfolio}>
                Lihat portofolio ↗
              </a>
              {CREATOR_LINKS.map((l) => (
                <a key={l.label} className="btn" href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="vals sec">
        <div className="wrap">
          <div className="hd">
            <h2>Yang kita pegang</h2>
          </div>
          <div className="grid">
            {VALUES.map((v, i) => (
              <div key={v.title} className={v.highlight ? 'val hl' : 'val'}>
                <span className="k">{String(i + 1).padStart(2, '0')}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="crowd cta sec">
        <div className="wrap">
          <div>
            <div className="mono crumb">↘ Digerakkan oleh komunitas</div>
            <h2 className="big">
              Kamu juga
              <br />
              <span className="g">bagian.</span>
            </h2>
            <p className="mu prose-narrow crowd-text">
              Warga Slowy tumbuh dari orang-orang yang menonton, bertanya, memperbaiki typo, dan
              membagikan materi ke temannya. Setiap kontribusi kecil membuat ruang belajar ini lebih
              baik.
            </p>
          </div>
          <Stamp href={ROUTES.kontribusi} lines={['Ikut', 'kontribusi']} />
        </div>
      </section>
    </>
  )
}

function TerminalBadge() {
  const text = { fontFamily: 'Space Mono,monospace', fontSize: 13, fontWeight: 700 }
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <rect x="30" y="40" width="140" height="110" fill="#0e0e0c" />
      <rect x="30" y="40" width="140" height="18" fill="#2a2a26" />
      <rect x="38" y="45" width="8" height="8" fill="#8fd400" />
      <rect x="50" y="45" width="8" height="8" fill="#e6e1d3" />
      <text x="42" y="86" fill="#8fd400" {...text}>
        $ whoami
      </text>
      <text x="42" y="108" fill="#e6e1d3" {...text}>
        arfy-slowy
      </text>
      <text x="42" y="132" fill="#8fd400" {...text}>
        $ █
      </text>
      <rect x="80" y="150" width="40" height="14" fill="#0e0e0c" />
      <rect x="56" y="164" width="88" height="8" fill="#0e0e0c" />
    </svg>
  )
}

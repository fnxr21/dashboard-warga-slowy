import { PageTitle } from '@/components/PageTitle'
import { Terminal, type TerminalLine } from '@/components/Terminal'
import '@/styles/pages/kontribusi.css'

const WAYS = [
  {
    title: 'Perbaiki',
    text: 'Typo, komentar yang membingungkan, atau kode yang tidak jalan di versi terbaru.',
  },
  { title: 'Tambah', text: 'Latihan, contoh soal, dan solusinya di repositori tutorial.' },
  {
    title: 'Laporkan',
    text: 'Temukan masalah tapi belum sempat memperbaiki? Buka Issue di repositori terkait.',
  },
] as const

const PR_STEPS = [
  'Fork repositori di GitHub.',
  'Buat branch dengan nama yang menjelaskan perubahan.',
  'Commit dengan pesan singkat dan jelas.',
  'Push, lalu buka pull request ke repositori WargaSlowy.',
] as const

const PR_COMMANDS: readonly TerminalLine[] = [
  { kind: 'comment', text: 'fork repositorinya di GitHub, lalu:' },
  { kind: 'command', text: 'git clone https://github.com/USERNAME/tutorial-rust' },
  { kind: 'command', text: 'cd tutorial-rust' },
  { kind: 'command', text: 'git checkout -b perbaiki-bab-3' },
  { kind: 'command', text: 'git commit -am "Perjelas penjelasan ownership"' },
  { kind: 'command', text: 'git push origin perbaiki-bab-3' },
  { kind: 'comment', text: 'buka pull request ke WargaSlowy/tutorial-rust' },
]

const GUIDELINES = [
  {
    title: 'Sopan dan sabar',
    text: 'Semua orang pernah jadi pemula. Jawab pertanyaan dengan ramah, tanpa merendahkan.',
  },
  {
    title: 'Bertanya dengan konteks',
    text: 'Sertakan kode, pesan error, dan apa yang sudah kamu coba. Orang lain jadi lebih mudah membantu.',
  },
  {
    title: 'Hargai karya orang',
    text: 'Cantumkan sumber saat memakai kode atau materi orang lain.',
  },
  {
    title: 'Tanpa spam & SARA',
    text: 'Fokus pada belajar. Promosi berlebihan dan ujaran kebencian tidak diterima.',
  },
] as const

export default function KontribusiPage() {
  return (
    <>
      <PageTitle crumb="Kontribusi" title="Ikut" accent="nyumbang.">
        Materi Warga Slowy terbuka. Siapa pun boleh membantu membuatnya lebih jelas, lebih benar,
        dan lebih lengkap.
      </PageTitle>

      <section className="sec">
        <div className="wrap">
          <div className="hd">
            <h2>Cara membantu</h2>
          </div>
          <div className="ways">
            {WAYS.map((w, i) => (
              <div key={w.title} className="way">
                <span className="k">{String(i + 1).padStart(2, '0')}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flow sec">
        <div className="wrap">
          <div>
            <h2 className="big h2big">
              Alur
              <br />
              pull request
            </h2>
            <ol>
              {PR_STEPS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
          <Terminal title="alur kontribusi" lines={PR_COMMANDS} />
        </div>
      </section>

      <section className="rules sec" id="pedoman">
        <div className="wrap">
          <div>
            <h2 className="big h2big">
              Pedoman
              <br />
              <span className="g">warga</span>
            </h2>
          </div>
          <ol className="jl">
            {GUIDELINES.map((g) => (
              <li key={g.title}>
                <div>
                  <h3>{g.title}</h3>
                  <p>{g.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}

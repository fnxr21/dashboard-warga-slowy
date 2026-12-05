import { PageTitle } from '@/components/PageTitle'
import { Terminal, type TerminalLine } from '@/components/Terminal'
import { PosterHeading, Section, SectionHeading } from '@/components/ui/Section'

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

      <Section>
        <SectionHeading>Cara membantu</SectionHeading>
        <div className="grid gap-4 md:grid-cols-3">
          {WAYS.map((w, i) => (
            <div key={w.title} className="border border-ln p-5 sm:p-6">
              <span className="font-display text-[56px]/none text-ac">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 mb-1.5 font-mono text-[17px] font-bold uppercase">{w.title}</h3>
              <p className="m-0 text-mu">{w.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        className="bg-cr text-bk"
        inner="grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12"
      >
        <div>
          <PosterHeading>
            Alur
            <br />
            pull request
          </PosterHeading>
          <ol className="mt-4 mb-0 list-decimal pl-5.5">
            {PR_STEPS.map((s) => (
              <li key={s} className="my-1.5">
                {s}
              </li>
            ))}
          </ol>
        </div>
        <Terminal title="alur kontribusi" lines={PR_COMMANDS} />
      </Section>

      <Section
        id="pedoman"
        inner="grid gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12"
      >
        <PosterHeading>
          Pedoman
          <br />
          <span className="text-ac">warga</span>
        </PosterHeading>
        <ol className="num-list">
          {GUIDELINES.map((g) => (
            <li key={g.title}>
              <div>
                <h3 className="mt-0 mb-1 font-mono text-[15px] font-bold uppercase">{g.title}</h3>
                <p className="m-0 text-[15px] text-mu">{g.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}

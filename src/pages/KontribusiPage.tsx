import { NumberCardGrid } from '@/components/ui/NumberCardGrid'
import { NumberedList, type NumberedItem } from '@/components/ui/NumberedList'
import { PageTitle } from '@/components/ui/PageTitle'
import { PosterHeading, Section, SectionHeading } from '@/components/ui/Section'
import { Terminal, type TerminalLine } from '@/components/ui/Terminal'
import { PeopleSection } from '@/features/people/PeopleSection'
import { SPLIT_GRID } from '@/lib/layout'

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

const GUIDELINES: readonly NumberedItem[] = [
  {
    title: 'Sopan dan sabar',
    body: 'Semua orang pernah jadi pemula. Jawab pertanyaan dengan ramah, tanpa merendahkan.',
  },
  {
    title: 'Bertanya dengan konteks',
    body: 'Sertakan kode, pesan error, dan apa yang sudah kamu coba. Orang lain jadi lebih mudah membantu.',
  },
  {
    title: 'Hargai karya orang',
    body: 'Cantumkan sumber saat memakai kode atau materi orang lain.',
  },
  {
    title: 'Tanpa spam & SARA',
    body: 'Fokus pada belajar. Promosi berlebihan dan ujaran kebencian tidak diterima.',
  },
]

export default function KontribusiPage() {
  return (
    <>
      <PageTitle crumb="Kontribusi" title="Ikut" accent="nyumbang.">
        Materi Warga Slowy terbuka. Siapa pun boleh membantu membuatnya lebih jelas, lebih benar,
        dan lebih lengkap.
      </PageTitle>

      <Section>
        <SectionHeading>Cara membantu</SectionHeading>
        <NumberCardGrid items={WAYS} />
      </Section>

      <Section id="people">
        <PeopleSection />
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

      <Section id="pedoman" inner={SPLIT_GRID}>
        <PosterHeading>
          Pedoman
          <br />
          <span className="text-ac">warga</span>
        </PosterHeading>
        <NumberedList items={GUIDELINES} />
      </Section>
    </>
  )
}

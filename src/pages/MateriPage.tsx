import type { ReactNode } from 'react'
import { PageTitle } from '@/components/PageTitle'
import { RepoRow } from '@/components/RepoRow'
import { TopicMap } from '@/components/TopicMap'
import { Section, SectionHeading } from '@/components/ui/Section'
import { LINKS } from '@/data/links'
import { TAG_FILTERS } from '@/data/repos'
import { useFilteredRepos } from '@/hooks/useFilteredRepos'
import { useMateriStore } from '@/store/useMateriStore'

const LEARNING_PATH: readonly ReactNode[] = [
  <>
    <code>tutorial-python</code> untuk dasar logika pemrograman.
  </>,
  <>
    <code>tutorial-java</code> atau <code>tutorial-rust</code> untuk tipe data dan memori.
  </>,
  <>
    <code>materi-arsitektur-komputer</code> untuk paham mesinnya.
  </>,
  <>
    <code>tutorial-assembly-aarch64</code> untuk bicara langsung ke CPU.
  </>,
  <>
    <code>enya</code> dan <code>belajar-container</code> untuk ngoprek sistem.
  </>,
]

export default function MateriPage() {
  return (
    <>
      <PageTitle crumb="Materi" title="Jalur" accent="belajar.">
        Semua materi diambil dari repositori GitHub WargaSlowy. Pilih topik, cari, lalu buka
        repositorinya untuk kode lengkap.
      </PageTitle>

      <Section inner="grid items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-9">
        <div>
          <SectionHeading>Repositori</SectionHeading>
          <TagChips />
          <SearchBox />
          <RepoList />
          <div className="flex justify-between gap-4 pt-3.5 label">
            <a href={LINKS.githubRepos}>Lihat 37 repositori di GitHub</a>
            <span className="text-ac">+</span>
          </div>
        </div>
        {/* Tablet: map and path side by side under the list. Desktop: sticky sidebar. */}
        <aside className="grid items-start gap-4 md:grid-cols-2 lg:sticky lg:top-4 lg:grid-cols-1">
          <TopicMap />
          <div className="border border-ln p-4 sm:p-5.5">
            <h2 className="mt-0 mb-3 font-display text-[26px] font-normal uppercase">
              Urutan yang disarankan
            </h2>
            <ol className="m-0 list-decimal pl-5.5 marker:font-bold marker:text-ac">
              {LEARNING_PATH.map((step, i) => (
                <li key={i} className="my-1.5">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </Section>
    </>
  )
}

function TagChips() {
  const tag = useMateriStore((s) => s.tag)
  const setTag = useMateriStore((s) => s.setTag)

  return (
    <div className="mb-3.5 flex flex-wrap gap-1.5" role="group" aria-label="Filter topik">
      {TAG_FILTERS.map((t) => (
        <button
          key={t}
          className="min-h-10.5 cursor-pointer border border-ln bg-transparent px-3.5 font-mono text-xs font-bold text-cr uppercase aria-pressed:border-ac aria-pressed:bg-ac aria-pressed:text-ink"
          type="button"
          aria-pressed={t === tag}
          onClick={() => setTag(t)}
        >
          {t}
        </button>
      ))}
    </div>
  )
}

function SearchBox() {
  const query = useMateriStore((s) => s.query)
  const setQuery = useMateriStore((s) => s.setQuery)

  return (
    <input
      className="mb-1.5 min-h-11.5 w-full border border-ln bg-bk2 px-3.5 font-mono text-base text-cr placeholder:text-mu"
      type="search"
      placeholder="Cari materi, mis. rust"
      aria-label="Cari materi"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  )
}

function RepoList() {
  const repos = useFilteredRepos()
  const query = useMateriStore((s) => s.query)

  return (
    <div aria-live="polite">
      {repos.length > 0 ? (
        repos.map(({ repo, index }) => <RepoRow key={repo.name} repo={repo} index={index} />)
      ) : (
        <div className="border border-dashed border-ln p-6 font-mono text-sm">
          Tidak ada materi yang cocok dengan “{query}”.
        </div>
      )}
    </div>
  )
}

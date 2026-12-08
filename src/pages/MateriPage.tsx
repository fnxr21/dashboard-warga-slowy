import { PageTitle } from '@/components/ui/PageTitle'
import { Section, SectionHeading } from '@/components/ui/Section'
import { LINKS } from '@/data/links'
import { RepoRow } from '@/features/materi/RepoRow'
import { TAG_FILTERS } from '@/features/materi/repos'
import { TopicMap } from '@/features/materi/TopicMap'
import { useFilteredRepos } from '@/features/materi/useFilteredRepos'
import { useMateriStore } from '@/features/materi/useMateriStore'
import { YoutubeCommentsCard } from '@/features/youtube/YoutubeCommentsCard'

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
        {/* Single column: the map, then the comments card. Not sticky, because with the comments
            the sidebar is taller than the viewport. */}
        <aside className="grid items-start gap-4">
          <TopicMap />
          <YoutubeCommentsCard />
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

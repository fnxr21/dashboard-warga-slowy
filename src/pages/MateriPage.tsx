import type { ReactNode } from 'react'
import { PageTitle } from '@/components/PageTitle'
import { RepoRow } from '@/components/RepoRow'
import { TopicMap } from '@/components/TopicMap'
import { LINKS } from '@/data/links'
import { TAG_FILTERS } from '@/data/repos'
import { useFilteredRepos } from '@/hooks/useFilteredRepos'
import { useMateriStore } from '@/store/useMateriStore'
import '@/styles/pages/materi.css'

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

      <section className="lay sec">
        <div className="wrap">
          <div>
            <div className="hd">
              <h2>Repositori</h2>
            </div>
            <TagChips />
            <SearchBox />
            <RepoList />
            <div className="all mono">
              <a href={LINKS.githubRepos}>Lihat 37 repositori di GitHub</a>
              <span className="g">+</span>
            </div>
          </div>
          <aside className="aside">
            <TopicMap />
            <div className="path">
              <h2>Urutan yang disarankan</h2>
              <ol>
                {LEARNING_PATH.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

function TagChips() {
  const tag = useMateriStore((s) => s.tag)
  const setTag = useMateriStore((s) => s.setTag)

  return (
    <div className="chips" role="group" aria-label="Filter topik">
      {TAG_FILTERS.map((t) => (
        <button
          key={t}
          className="chip"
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
      className="search"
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
        <div className="empty">Tidak ada materi yang cocok dengan “{query}”.</div>
      )}
    </div>
  )
}

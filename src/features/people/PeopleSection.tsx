import { useEffect, useState } from 'react'
import { SectionHeading } from '@/components/ui/Section'
import { LINKS } from '@/data/links'
import { githubAvatar, type Person } from '@/features/people/people'
import { usePeopleStore } from '@/features/people/usePeopleStore'

const AVATAR_SIZE = 320
/** Cards shown before "Tampilkan semua". */
const INITIAL_VISIBLE = 6

export function PeopleSection() {
  const status = usePeopleStore((s) => s.status)
  const load = usePeopleStore((s) => s.load)
  const people = usePeopleStore((s) => s.people)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    void load()
  }, [load])

  const hidden = people.length - INITIAL_VISIBLE
  const visible = expanded || hidden <= 0 ? people : people.slice(0, INITIAL_VISIBLE)

  return (
    <>
      <SectionHeading count={people.length}>People</SectionHeading>
      <p className="mt-0 mb-5 max-w-[40em] text-mu">
        Warga yang tergabung di organisasi GitHub WargaSlowy.
      </p>

      <ul
        id="people-list"
        aria-busy={status === 'loading'}
        // 2 / 3 / 6 columns divide INITIAL_VISIBLE evenly, so the first rows are always full.
        className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6"
      >
        {visible.map((p) => (
          <PersonCard key={p.login} person={p} />
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 label">
        {hidden > 0 ? (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls="people-list"
            className="min-h-11 cursor-pointer border border-ln bg-transparent px-4 text-cr hover:border-acid hover:text-ac"
          >
            {expanded ? 'Tampilkan lebih sedikit' : `Tampilkan semua (+${hidden})`}
          </button>
        ) : (
          <span />
        )}
        <a href={LINKS.githubPeople}>Lihat di GitHub ↗</a>
      </div>
    </>
  )
}

function PersonCard({ person }: { person: Person }) {
  return (
    <li>
      <a
        href={person.profileUrl}
        title={`${person.name} (@${person.login})`}
        className="group flex h-full flex-col border border-ln no-underline transition-colors duration-150 hover:border-acid"
      >
        <img
          src={githubAvatar(person.avatarUrl, AVATAR_SIZE)}
          alt=""
          width={AVATAR_SIZE}
          height={AVATAR_SIZE}
          loading="lazy"
          className="block aspect-square w-full bg-bk2 object-cover grayscale transition-[filter] duration-150 group-hover:grayscale-0"
        />
        <div className="border-t border-ln px-3 py-2.5 sm:px-4 sm:py-3">
          <div className="truncate font-mono text-xs font-bold uppercase group-hover:text-ac sm:text-sm">
            {person.name}
          </div>
          <div className="truncate font-mono text-[11px] text-mu sm:text-xs">@{person.login}</div>
        </div>
      </a>
    </li>
  )
}

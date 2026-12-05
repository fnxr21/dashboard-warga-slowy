import { ArrowUpRight } from '@/components/Icons'
import { LINKS } from '@/data/links'
import type { Repo } from '@/data/repos'

interface RepoRowProps {
  repo: Repo
  /** Position in the full repo list; shown as the big two-digit number. */
  index: number
}

export function RepoRow({ repo, index }: RepoRowProps) {
  return (
    <a className="row" href={`${LINKS.github}/${repo.name}`}>
      <span className="n">{String(index + 1).padStart(2, '0')}</span>
      <div>
        <h3>{repo.name}</h3>
        <p>{repo.description}</p>
        <div className="meta">
          {repo.tag} · {repo.language}
        </div>
      </div>
      <ArrowUpRight />
    </a>
  )
}

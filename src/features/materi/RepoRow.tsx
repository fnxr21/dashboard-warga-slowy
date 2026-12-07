import { ArrowUpRight } from '@/components/ui/Icons'
import { LINKS } from '@/data/links'
import type { Repo } from '@/features/materi/repos'
import { twoDigits } from '@/lib/format'

interface RepoRowProps {
  repo: Repo
  /** Position in the full repo list; shown as the big two-digit number. */
  index: number
}

export function RepoRow({ repo, index }: RepoRowProps) {
  return (
    <a
      href={`${LINKS.github}/${repo.name}`}
      className="group grid grid-cols-[52px_minmax(0,1fr)_20px] items-center gap-3 border-b border-ln py-4 no-underline xs:grid-cols-[76px_minmax(0,1fr)_28px] xs:gap-4"
    >
      <span className="font-display text-[46px]/none text-ac xs:text-[64px]">
        {twoDigits(index + 1)}
      </span>
      <div>
        <h3 className="m-0 mb-1 font-mono text-[15px] font-bold wrap-anywhere uppercase group-hover:text-ac sm:text-base">
          {repo.name}
        </h3>
        <p className="m-0 text-sm text-mu">{repo.description}</p>
        <div className="mt-1.5 font-mono text-[11px] font-bold text-mu uppercase">
          {repo.tag} · {repo.language}
        </div>
      </div>
      <ArrowUpRight className="text-ac transition-transform duration-150 group-hover:translate-x-0.75 group-hover:-translate-y-0.75" />
    </a>
  )
}

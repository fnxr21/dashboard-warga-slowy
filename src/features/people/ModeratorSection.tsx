import { SectionHeading } from '@/components/ui/Section'
import { githubAvatar, MODERATORS, type Moderator } from '@/features/people/people'

const AVATAR_SIZE = 240

export function ModeratorSection() {
  return (
    <>
      <SectionHeading count={MODERATORS.length}>Moderator</SectionHeading>
      <p className="mt-0 mb-5 max-w-[40em] text-mu">
        Warga yang membantu menjaga komunitas tetap ramah dan tertata.
      </p>
      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {MODERATORS.map((m) => (
          <ModeratorCard key={m.login} moderator={m} />
        ))}
      </ul>
    </>
  )
}

function ModeratorCard({ moderator }: { moderator: Moderator }) {
  return (
    <li>
      <a
        href={moderator.profileUrl}
        title={`${moderator.name} (@${moderator.login}) di GitHub`}
        className="group flex h-full flex-col items-center gap-3 border border-ln p-4 text-center no-underline transition-colors duration-150 hover:border-acid sm:p-5"
      >
        <img
          src={githubAvatar(moderator.avatarUrl, AVATAR_SIZE)}
          alt=""
          width={AVATAR_SIZE}
          height={AVATAR_SIZE}
          loading="lazy"
          className="block aspect-square w-3/5 rounded-full border-2 border-acid bg-bk2 object-cover"
        />
        <div className="w-full min-w-0">
          <div className="truncate font-mono text-sm font-bold uppercase group-hover:text-ac">
            {moderator.name}
          </div>
          <div className="truncate font-mono text-xs text-mu">
            @{moderator.login} <span aria-hidden="true">↗</span>
          </div>
          <div className="mt-2 inline-block bg-acid px-2 py-0.5 label text-[11px] text-ink">
            {moderator.role}
          </div>
        </div>
      </a>
    </li>
  )
}

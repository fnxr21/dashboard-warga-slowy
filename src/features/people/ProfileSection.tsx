import clsx from 'clsx'
import { SectionHeading } from '@/components/ui/Section'
import { githubAvatar, type CommunityProfile } from '@/features/people/people'

const AVATAR_SIZE = 240

interface ProfileSectionProps {
  title: string
  description: string
  profiles: readonly CommunityProfile[]
  /** Centres the heading, intro and cards (cards keep the same width as in the left-aligned grid). */
  centered?: boolean
}

/** Counted heading, one-line intro and a grid of GitHub profile cards (moderators, partners). */
export function ProfileSection({
  title,
  description,
  profiles,
  centered = false,
}: ProfileSectionProps) {
  return (
    <>
      <SectionHeading count={profiles.length} centered={centered}>
        {title}
      </SectionHeading>
      <p className={clsx('mt-0 mb-5 max-w-[40em] text-mu', centered && 'mx-auto text-center')}>
        {description}
      </p>
      {/* Centred: a wrapping flex row, with each card sized like a 2 / 3 / 4-column grid cell. */}
      <ul
        className={clsx(
          'm-0 list-none gap-3 p-0 sm:gap-4',
          centered
            ? 'flex flex-wrap justify-center *:w-[calc(50%-6px)] sm:*:w-[calc((100%-32px)/3)] lg:*:w-[calc(25%-12px)]'
            : 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
        )}
      >
        {profiles.map((p) => (
          <ProfileCard key={p.login} profile={p} />
        ))}
      </ul>
    </>
  )
}

function ProfileCard({ profile }: { profile: CommunityProfile }) {
  return (
    <li>
      <a
        href={profile.profileUrl}
        title={`${profile.name} (@${profile.login}) di GitHub`}
        className="group flex h-full flex-col items-center gap-3 border border-ln p-4 text-center no-underline transition-colors duration-150 hover:border-acid sm:p-5"
      >
        <img
          src={githubAvatar(profile.avatarUrl, AVATAR_SIZE)}
          alt=""
          width={AVATAR_SIZE}
          height={AVATAR_SIZE}
          loading="lazy"
          className="block aspect-square w-3/5 rounded-full border-2 border-acid bg-bk2 object-cover"
        />
        <div className="w-full min-w-0">
          <div className="truncate font-mono text-sm font-bold uppercase group-hover:text-ac">
            {profile.name}
          </div>
          <div className="truncate font-mono text-xs text-mu">
            @{profile.login} <span aria-hidden="true">↗</span>
          </div>
          <div className="mt-2 inline-block bg-acid px-2 py-0.5 label text-[11px] text-ink">
            {profile.role}
          </div>
        </div>
      </a>
    </li>
  )
}

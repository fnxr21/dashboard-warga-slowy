import type { ReactNode } from 'react'
import type { SocialKey } from '@/data/links'

const SOCIAL_PATHS: Record<SocialKey, ReactNode> = {
  youtube: (
    <>
      <rect
        x="2"
        y="5"
        width="20"
        height="14"
        rx="3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M10 9l5 3-5 3z" fill="currentColor" />
    </>
  ),
  instagram: (
    <>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.3" fill="currentColor" />
    </>
  ),
  threads: (
    <path
      d="M16.5 11c-.3-3-2-4.5-4.6-4.5-2.4 0-4 1.4-4.4 3.3M17 12.5c0 4-2.3 6.5-5.2 6.5C8.3 19 6 16.2 6 12s2.3-7 5.8-7c3.6 0 5.9 2.4 6.2 6.2M10 13.5c0 1.3 1.1 2.1 2.4 2s2.6-1 2.6-3.6c-1.1-.4-5-.9-5 1.6z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  ),
  github: (
    <path
      d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C6.6 2.8 5.6 3.1 5.6 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  discord: (
    <>
      <path
        d="M8.5 5.5C6.8 5.8 5.4 6.3 4 7.2 2.3 9.9 1.7 12.6 2 15.4c1.6 1.2 3.2 1.9 4.8 2.3l1-1.6M15.5 5.5c1.7.3 3.1.8 4.5 1.7 1.7 2.7 2.3 5.4 2 8.2-1.6 1.2-3.2 1.9-4.8 2.3l-1-1.6M7 16c3.3 1.4 6.7 1.4 10 0M8.5 5.5l.6 1.3c1.9-.3 3.9-.3 5.8 0l.6-1.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="12" r="1.6" fill="currentColor" />
      <circle cx="15" cy="12" r="1.6" fill="currentColor" />
    </>
  ),
  portfolio: (
    <>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path
        d="M3 12h18M12 3c-4 4-4 14 0 18M12 3c4 4 4 14 0 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </>
  ),
}

export function SocialIcon({
  name,
  size = 20,
  className,
}: {
  name: SocialKey
  size?: number
  className?: string
}) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {SOCIAL_PATHS[name]}
    </svg>
  )
}

export function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path d="M3 15L15 3M6 3h9v9" stroke="currentColor" strokeWidth="2.5" fill="none" />
    </svg>
  )
}

export function Logo({ size = 34 }: { size?: number }) {
  return (
    <img
      src="/wargaslowy_banner.png"
      width={size}
      height={size}
      alt=""
      className="block shrink-0"
    />
  )
}

export function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
      {open ? (
        <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="2.5" />
      ) : (
        <path d="M2 5h18M2 11h18M2 17h18" stroke="currentColor" strokeWidth="2.5" />
      )}
    </svg>
  )
}

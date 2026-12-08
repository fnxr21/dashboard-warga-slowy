export interface Person {
  login: string
  /** Display name from the GitHub profile; falls back to the login when unset. */
  name: string
  avatarUrl: string
  profileUrl: string
}

const GITHUB_API = 'https://api.github.com'
const ORG = 'WargaSlowy'

/** GitHub avatar URL resized server-side to `size` pixels. */
export function githubAvatar(url: string, size: number) {
  const u = new URL(url)
  u.searchParams.set('s', String(size))
  return u.toString()
}

/** Public members of the org, read without a token (60 requests/hour per visitor IP). */
export const ORG_MEMBERS_URL = `${GITHUB_API}/orgs/${ORG}/public_members?per_page=100`
export const userUrl = (login: string) => `${GITHUB_API}/users/${encodeURIComponent(login)}`

/** Founder's GitHub profile (github.com/slowy07), used on the Tentang page. */
export const FOUNDER: Person = {
  login: 'slowy07',
  name: 'Arfy Slowy',
  avatarUrl: 'https://avatars.githubusercontent.com/u/40540262?v=4',
  profileUrl: 'https://github.com/slowy07',
}

/** A GitHub profile shown as a card on the Tentang page, with a short role label. */
export interface CommunityProfile extends Person {
  /** Short role label shown under the name. */
  role: string
}

/** Community moderators, shown on the Tentang page. Add new moderators here. */
export const MODERATORS: readonly CommunityProfile[] = [
  {
    login: 'fnxr21',
    name: 'Fandi',
    role: 'Moderator',
    avatarUrl: 'https://avatars.githubusercontent.com/u/103301177?v=4',
    profileUrl: 'https://github.com/fnxr21',
  },
  {
    login: 'MMADUs',
    name: 'Muhammad Nizwa',
    role: 'Moderator',
    avatarUrl: 'https://avatars.githubusercontent.com/u/143238220?v=4',
    profileUrl: 'https://github.com/MMADUs',
  },
  {
    login: 'nongpal',
    name: 'Nongpal',
    role: 'Moderator',
    avatarUrl: 'https://avatars.githubusercontent.com/u/143192751?v=4',
    profileUrl: 'https://github.com/nongpal',
  },
  {
    login: '0xFA99',
    name: 'Fajar',
    role: 'Moderator',
    avatarUrl: 'https://avatars.githubusercontent.com/u/81978913?v=4',
    profileUrl: 'https://github.com/0xFA99',
  },
]

/** Partner communities, shown on the Tentang page below the moderators. */
export const PARTNERS: readonly CommunityProfile[] = [
  {
    login: 'webprogrammingunpas',
    name: 'WPU',
    role: 'Partner',
    avatarUrl: 'https://avatars.githubusercontent.com/u/49673232?v=4',
    profileUrl: 'https://github.com/webprogrammingunpas',
  },
  {
    login: 'kelasterbuka',
    name: 'Kelas Terbuka',
    role: 'Partner',
    avatarUrl: 'https://avatars.githubusercontent.com/u/36947813?v=4',
    profileUrl: 'https://github.com/kelasterbuka',
  },
]

/**
 * Snapshot of the org's public members (as of 2026-12-08), shown on a first visit until GitHub
 * answers, and whenever the API fails with nothing cached. Keep it in step with the org's People page.
 */
export const PEOPLE_FALLBACK: readonly Person[] = [
  {
    login: 'fnxr21',
    name: 'Fandi',
    avatarUrl: 'https://avatars.githubusercontent.com/u/103301177?v=4',
    profileUrl: 'https://github.com/fnxr21',
  },
  {
    login: 'slowy07',
    name: 'arfy slowy',
    avatarUrl: 'https://avatars.githubusercontent.com/u/40540262?v=4',
    profileUrl: 'https://github.com/slowy07',
  },
]

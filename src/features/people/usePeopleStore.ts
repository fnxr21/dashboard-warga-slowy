import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { ORG_MEMBERS_URL, PEOPLE_FALLBACK, userUrl, type Person } from '@/features/people/people'

type Status = 'idle' | 'loading' | 'ready' | 'error'

/**
 * How long a fetched member list is reused before asking GitHub again. Unauthenticated calls are
 * capped at 60/hour per visitor IP and each load costs 1 + one per member.
 */
const CACHE_TTL_MS = 60 * 60 * 1000

interface PeopleState {
  people: readonly Person[]
  /** When `people` last came from GitHub (epoch ms); 0 means it is still the built-in snapshot. */
  fetchedAt: number
  status: Status
  /** Loads the org's public members once per session, skipping GitHub while the cache is fresh. */
  load: () => Promise<void>
}

interface GitHubMember {
  login: string
  avatar_url: string
  html_url: string
}

interface GitHubUser {
  name: string | null
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
  if (!res.ok) throw new Error(`GitHub API ${res.status}`)
  return res.json() as Promise<T>
}

async function fetchPeople(): Promise<Person[]> {
  const members = await getJson<GitHubMember[]>(ORG_MEMBERS_URL)
  // The members endpoint has no display names; a missing profile just falls back to the login.
  const names = await Promise.all(
    members.map((m) =>
      getJson<GitHubUser>(userUrl(m.login))
        .then((u) => u.name)
        .catch(() => null),
    ),
  )
  return members.map((m, i) => ({
    login: m.login,
    name: names[i]?.trim() || m.login,
    avatarUrl: m.avatar_url,
    profileUrl: m.html_url,
  }))
}

export const usePeopleStore = create<PeopleState>()(
  persist(
    (set, get) => ({
      people: PEOPLE_FALLBACK,
      fetchedAt: 0,
      status: 'idle',
      load: async () => {
        const { status, fetchedAt } = get()
        if (status !== 'idle') return
        if (Date.now() - fetchedAt < CACHE_TTL_MS) {
          set({ status: 'ready' })
          return
        }
        set({ status: 'loading' })
        try {
          const people = await fetchPeople()
          if (people.length > 0) set({ people, fetchedAt: Date.now() })
          set({ status: 'ready' })
        } catch {
          // Rate-limited or offline: keep the last good list (or the snapshot) on screen.
          set({ status: 'error' })
        }
      },
    }),
    {
      name: 'ws-people',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ people, fetchedAt }) => ({ people, fetchedAt }),
    },
  ),
)

import { useMemo } from 'react'
import { ALL_TAG, REPOS } from '@/features/materi/repos'
import { useMateriStore } from '@/features/materi/useMateriStore'

export function useFilteredRepos() {
  const tag = useMateriStore((s) => s.tag)
  const query = useMateriStore((s) => s.query)

  return useMemo(() => {
    const q = query.trim().toLowerCase()
    return REPOS.map((repo, index) => ({ repo, index })).filter(({ repo }) => {
      if (tag !== ALL_TAG && repo.tag !== tag) return false
      if (!q) return true
      return [repo.name, repo.description, repo.language, repo.tag]
        .join(' ')
        .toLowerCase()
        .includes(q)
    })
  }, [tag, query])
}

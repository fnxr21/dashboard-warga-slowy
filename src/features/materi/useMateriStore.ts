import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { ALL_TAG, TAG_FILTERS, type TagFilter } from '@/features/materi/repos'

interface MateriState {
  tag: TagFilter
  query: string
  setTag: (tag: TagFilter) => void
  setQuery: (query: string) => void
  reset: () => void
}

export const useMateriStore = create<MateriState>()(
  persist(
    (set) => ({
      tag: ALL_TAG,
      query: '',
      setTag: (tag) => set({ tag }),
      setQuery: (query) => set({ query }),
      reset: () => set({ tag: ALL_TAG, query: '' }),
    }),
    {
      name: 'ws-materi',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Only the chosen topic is remembered between visits; the search box starts empty.
      partialize: (state) => ({ tag: state.tag }),
      merge: (persisted, current) => {
        const tag = (persisted as Partial<MateriState> | undefined)?.tag
        return { ...current, tag: tag && TAG_FILTERS.includes(tag) ? tag : current.tag }
      },
    },
  ),
)

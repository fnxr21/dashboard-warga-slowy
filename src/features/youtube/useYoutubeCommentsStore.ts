import { create } from 'zustand'
import { COMMENTS_URL, type YoutubeCommentsData } from '@/features/youtube/comments'

type Status = 'idle' | 'loading' | 'ready' | 'error'

interface YoutubeCommentsState {
  data: YoutubeCommentsData | null
  status: Status
  /** Fetches comments.json once per session; later calls are no-ops. */
  load: () => Promise<void>
}

export const useYoutubeCommentsStore = create<YoutubeCommentsState>()((set, get) => ({
  data: null,
  status: 'idle',
  load: async () => {
    if (get().status !== 'idle') return
    set({ status: 'loading' })
    try {
      const res = await fetch(COMMENTS_URL)
      if (!res.ok) throw new Error(`comments.json ${res.status}`)
      const data = (await res.json()) as YoutubeCommentsData
      set({ data, status: 'ready' })
    } catch {
      // No data branch yet, or GitHub unreachable: the card simply stays hidden.
      // In `npm run dev` only, show made-up sample data instead so the card can be previewed;
      // the import is dropped from production builds.
      if (import.meta.env.DEV) {
        const { SAMPLE_COMMENTS } = await import('@/features/youtube/sampleComments')
        set({ data: SAMPLE_COMMENTS, status: 'ready' })
        return
      }
      set({ status: 'error' })
    }
  },
}))

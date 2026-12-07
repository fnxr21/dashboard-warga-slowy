import { create } from 'zustand'

export type LoadingReason = 'boot' | 'page' | 'section' | 'external'

interface UiState {
  navOpen: boolean
  toggleNav: () => void
  closeNav: () => void
  /** Why the loading screen is up, or null when it is hidden. */
  loading: LoadingReason | null
  /** Increments on every show, so a stale timer cannot hide a newer loading screen. */
  loadingId: number
  showLoading: (reason: LoadingReason) => number
  hideLoading: (id?: number) => void
}

export const useUiStore = create<UiState>()((set, get) => ({
  navOpen: false,
  toggleNav: () => set((s) => ({ navOpen: !s.navOpen })),
  closeNav: () => set({ navOpen: false }),
  loading: 'boot',
  loadingId: 0,
  showLoading: (reason) => {
    const id = get().loadingId + 1
    set({ loading: reason, loadingId: id })
    return id
  },
  hideLoading: (id) => {
    if (id === undefined || id === get().loadingId) set({ loading: null })
  },
}))

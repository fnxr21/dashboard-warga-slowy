import type { YoutubeCommentsData } from '@/features/youtube/comments'

/** Comments per sample video; 45 in total so the 20-at-a-time loading can be tried. */
const SAMPLE_COUNTS = [15, 0, 30]

/**
 * Made-up data so the comments card can be previewed in `npm run dev` before the `data` branch
 * exists. Never used in production builds (see useYoutubeCommentsStore).
 */
export const SAMPLE_COMMENTS: YoutubeCommentsData = {
  updatedAt: '2026-12-08T00:00:00+00:00',
  videos: SAMPLE_COUNTS.map((count, v) => ({
    id: `contoh-${v + 1}`,
    title: `Contoh video ${v + 1} (data dev)`,
    publishedAt: `2026-12-0${v + 1}T10:00:00+00:00`,
    comments: Array.from({ length: count }, (_, c) => ({
      id: `contoh-${v + 1}-${c + 1}`,
      author: `@contoh-warga-${c + 1}`,
      text: `Komentar contoh ${c + 1} untuk video ${v + 1}. Hanya tampil di mode dev, bukan komentar asli.`,
      likeCount: c % 4 === 0 ? 0 : c,
      publishedAt: new Date(Date.UTC(2026, 11, v + 2, 23 - (c % 24), c)).toISOString(),
    })),
  })),
}

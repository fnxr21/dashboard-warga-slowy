/** Shape of comments.json written by scripts/fetch_youtube_comments.py. */
export interface YoutubeComment {
  id: string
  author: string
  text: string
  likeCount: number
  publishedAt: string
}

export interface YoutubeVideo {
  id: string
  title: string
  publishedAt: string
  comments: YoutubeComment[]
}

export interface YoutubeCommentsData {
  updatedAt: string
  videos: YoutubeVideo[]
}

/** Refreshed every 6 hours by the "YouTube comments" GitHub Actions workflow. */
export const COMMENTS_URL =
  'https://raw.githubusercontent.com/fnxr21/dashboard-warga-slowy/data/comments.json'

import clsx from 'clsx'
import { useEffect, useMemo, useRef, useState } from 'react'
import { SocialIcon } from '@/components/ui/Icons'
import type { YoutubeComment } from '@/features/youtube/comments'
import { useYoutubeCommentsStore } from '@/features/youtube/useYoutubeCommentsStore'

/** Comments added to the list each time the reader reaches its end. */
const PAGE_SIZE = 20

const dateFormat = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})
const formatDate = (iso: string) => dateFormat.format(new Date(iso))

/**
 * Comments from the latest videos as one newest-first list. Renders 20 at a time and adds the
 * next 20 when the reader scrolls to the end of the list. Hidden until data loads.
 */
export function YoutubeCommentsCard({ className }: { className?: string }) {
  const data = useYoutubeCommentsStore((s) => s.data)
  const load = useYoutubeCommentsStore((s) => s.load)
  const [visible, setVisible] = useState(PAGE_SIZE)
  const listRef = useRef<HTMLDivElement>(null)
  const moreRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    void load()
  }, [load])

  const comments = useMemo(
    () =>
      (data?.videos ?? [])
        .flatMap((v) => v.comments)
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    [data],
  )
  const hasMore = visible < comments.length
  const showMore = () => setVisible((v) => v + PAGE_SIZE)

  // Load the next page as soon as the "more" button scrolls into view inside the list.
  useEffect(() => {
    const target = moreRef.current
    if (!target || !hasMore) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setVisible((v) => v + PAGE_SIZE)
      },
      { root: listRef.current, rootMargin: '120px' },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [hasMore, visible])

  if (comments.length === 0) return null

  return (
    <section
      className={clsx('border border-ln p-4 sm:p-5.5', className)}
      aria-labelledby="yt-comments-title"
    >
      <h2
        id="yt-comments-title"
        className="mt-0 mb-3 flex items-center gap-2 font-display text-[26px] font-normal uppercase"
      >
        Kata warga di YouTube
        <SocialIcon name="youtube" size={28} className="shrink-0 text-red" />
      </h2>

      <div
        ref={listRef}
        className="-mr-2 max-h-120 overflow-y-auto overscroll-contain border-t border-ln pr-2"
      >
        <ul className="m-0 list-none p-0" aria-live="polite">
          {comments.slice(0, visible).map((c) => (
            <CommentItem key={c.id} comment={c} />
          ))}
        </ul>
        {hasMore && (
          <button
            ref={moreRef}
            type="button"
            onClick={showMore}
            className="mt-3 min-h-10 w-full cursor-pointer border border-ln bg-transparent font-mono text-xs font-bold text-cr uppercase hover:border-acid hover:text-ac"
          >
            Muat {Math.min(PAGE_SIZE, comments.length - visible)} lagi
          </button>
        )}
      </div>
    </section>
  )
}

function CommentItem({ comment }: { comment: YoutubeComment }) {
  return (
    <li className="border-b border-ln py-3">
      <div className="flex flex-wrap items-baseline gap-x-2 font-mono text-xs">
        <span className="font-bold">{comment.author}</span>
        <span className="text-[11px] text-mu">{formatDate(comment.publishedAt)}</span>
      </div>
      <p className="mt-1 mb-0 line-clamp-4 text-sm wrap-anywhere whitespace-pre-line">
        {comment.text}
      </p>
      {comment.likeCount > 0 && (
        <div className="mt-1 font-mono text-[11px] text-mu">
          <span className="text-red">♥</span> {comment.likeCount}
        </div>
      )}
    </li>
  )
}

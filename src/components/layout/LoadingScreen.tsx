import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { useUiStore, type LoadingReason } from '@/store/useUiStore'

/** Minimum time the loading screen stays up, so it never just flickers. */
const MIN_LOADING_MS = 500
/** Upper bound in case web fonts never report ready (offline, blocked CDN). */
const MAX_LOADING_MS = 3000

const MESSAGES: Record<LoadingReason, string> = {
  boot: 'Memuat… pelan-pelan, asal paham.',
  page: 'Pindah halaman…',
  section: 'Menuju bagian…',
  external: 'Membuka tautan luar…',
}

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))

/** A plain left click on a same-tab http(s) link to another site. */
function externalLinkFrom(e: MouseEvent): HTMLAnchorElement | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
    return null
  }
  const a = (e.target as Element | null)?.closest('a')
  if (!a || !a.href || a.hasAttribute('download')) return null
  if (a.target && a.target !== '_self') return null
  const url = new URL(a.href, window.location.href)
  if (!/^https?:$/.test(url.protocol) || url.origin === window.location.origin) return null
  return a
}

export function LoadingScreen() {
  const loading = useUiStore((s) => s.loading)
  const showLoading = useUiStore((s) => s.showLoading)
  const hideLoading = useUiStore((s) => s.hideLoading)
  const reduceMotion = useReducedMotion()
  const { pathname, hash } = useLocation()
  const previous = useRef({ pathname, hash })

  // First load: hold for the minimum time and until fonts are in, so there is no font swap.
  useEffect(() => {
    const ready = Promise.all([wait(MIN_LOADING_MS), document.fonts.ready])
    void Promise.race([ready, wait(MAX_LOADING_MS)]).then(() => hideLoading(0))
  }, [hideLoading])

  // In-app navigation: a new page, or a jump to a #section. A layout effect runs before the browser
  // paints the new route, so the overlay is already up and the new page never flashes first.
  useLayoutEffect(() => {
    const prev = previous.current
    previous.current = { pathname, hash }
    if (prev.pathname === pathname && prev.hash === hash) return
    const id = showLoading(prev.pathname !== pathname ? 'page' : 'section')
    const timer = window.setTimeout(() => hideLoading(id), MIN_LOADING_MS)
    return () => window.clearTimeout(timer)
  }, [pathname, hash, showLoading, hideLoading])

  // Links to other sites: show the screen, then leave once it has been up for the minimum time.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = externalLinkFrom(e)
      if (!a) return
      e.preventDefault()
      const id = showLoading('external')
      window.setTimeout(() => window.location.assign(a.href), MIN_LOADING_MS)
      // If the browser never leaves (blocked or failed navigation), give the page back.
      window.setTimeout(() => hideLoading(id), MAX_LOADING_MS)
    }
    // Coming back with the Back button restores this page from cache with the screen still up.
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) hideLoading()
    }
    document.addEventListener('click', onClick)
    window.addEventListener('pageshow', onPageShow)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('pageshow', onPageShow)
    }
  }, [showLoading, hideLoading])

  // Keep the page behind from scrolling while the overlay is up.
  useEffect(() => {
    if (!loading) return
    const root = document.documentElement
    const before = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = before
    }
  }, [loading])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loading"
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-70 grid place-items-center bg-bk text-cr"
          // Only links to other sites fade in (the current page is still the one on screen);
          // everything else covers the page from the very first frame.
          initial={loading === 'external' ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: '-4%' }}
          transition={{ duration: loading === 'boot' ? 0.35 : 0.2, ease: 'easeInOut' }}
        >
          <div className="flex flex-col items-center gap-5 px-4">
            <motion.img
              src="/wargaslowy_banner.png"
              alt=""
              width={96}
              height={96}
              className="block size-20 sm:size-24"
              initial={reduceMotion ? false : { scale: 0.8, opacity: 0 }}
              animate={reduceMotion ? undefined : { scale: 1, opacity: 1, rotate: [0, -6, 6, 0] }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
            <motion.div
              className="headline text-[clamp(40px,10vw,72px)]"
              initial={reduceMotion ? false : { y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.05 }}
            >
              Warga <span className="text-ac">Slowy</span>
            </motion.div>
            <div className="h-1 w-40 overflow-hidden bg-ln sm:w-48" aria-hidden="true">
              <motion.div
                className="h-full origin-left bg-acid"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: MIN_LOADING_MS / 1000, ease: 'easeInOut' }}
              />
            </div>
            <span className="label text-mu">{MESSAGES[loading]}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

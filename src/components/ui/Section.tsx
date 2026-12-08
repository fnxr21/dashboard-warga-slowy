import clsx from 'clsx'
import type { ReactNode } from 'react'

interface SectionProps {
  /** Classes for the full-bleed `<section>` (background, colour). */
  className?: string
  /** Classes for the inner container (grid layout). */
  inner?: string
  id?: string
  children: ReactNode
}

/** Full-width band with a top rule and the centred site container inside. */
export function Section({ className, inner, id, children }: SectionProps) {
  return (
    <section id={id} className={clsx('section-rule', className)}>
      <div className={clsx('container-site', inner)}>{children}</div>
    </section>
  )
}

/** Small mono heading followed by a hairline that fills the rest of the row. */
export function SectionHeading({
  className,
  count,
  centered = false,
  children,
}: {
  className?: string
  /** Shown after the title as "· n", e.g. the number of people listed. */
  count?: number
  /** Puts the title in the middle with a hairline on both sides. */
  centered?: boolean
  children: ReactNode
}) {
  return (
    <div
      className={clsx(
        "mb-4.5 flex items-center gap-3.5 after:flex-1 after:border-t after:border-ln after:content-['']",
        centered && "before:flex-1 before:border-t before:border-ln before:content-['']",
      )}
    >
      <h2 className={clsx('m-0 font-mono text-base font-bold uppercase sm:text-lg', className)}>
        {children}
        {count !== undefined && <span className="text-ac"> · {count}</span>}
      </h2>
    </div>
  )
}

/** Big poster headline used for section titles (two short lines). */
export function PosterHeading({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return <h2 className={clsx('headline text-[clamp(44px,6vw,76px)]', className)}>{children}</h2>
}

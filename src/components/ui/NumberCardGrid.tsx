import clsx from 'clsx'
import { twoDigits } from '@/lib/format'

export interface NumberCardItem {
  title: string
  text: string
  /** Fills the card with the accent colour. */
  highlight?: boolean
}

/** Grid of bordered cards, each led by a big two-digit number. */
export function NumberCardGrid({ items }: { items: readonly NumberCardItem[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item, i) => (
        <div
          key={item.title}
          className={clsx(
            'flex flex-col gap-2.5 border p-5 sm:p-6',
            item.highlight ? 'border-acid bg-acid text-ink' : 'border-ln',
          )}
        >
          <span
            className={clsx(
              'font-display text-[56px]/none',
              item.highlight ? 'text-ink' : 'text-ac',
            )}
          >
            {twoDigits(i + 1)}
          </span>
          <h3 className="m-0 font-mono text-lg font-bold uppercase">{item.title}</h3>
          <p className={clsx('m-0', item.highlight ? 'text-ink' : 'text-mu')}>{item.text}</p>
        </div>
      ))}
    </div>
  )
}

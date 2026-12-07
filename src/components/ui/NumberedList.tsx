import type { ReactNode } from 'react'

export interface NumberedItem {
  title: string
  body: ReactNode
}

/** Ordered list with big auto-numbered digits (see `.num-list` in global.css). */
export function NumberedList({ items }: { items: readonly NumberedItem[] }) {
  return (
    <ol className="num-list">
      {items.map((item) => (
        <li key={item.title}>
          <div>
            <h3 className="mt-0 mb-1 font-mono text-[15px] font-bold uppercase">{item.title}</h3>
            <p className="m-0 text-[15px] text-mu">{item.body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

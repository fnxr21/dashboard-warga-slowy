import clsx from 'clsx'
import type { ReactNode } from 'react'

/** Small "↘ label" line above a big headline. `accent` colours it green (off on green bands). */
export function Crumb({ accent = true, children }: { accent?: boolean; children: ReactNode }) {
  return <div className={clsx('mb-5 label', accent && 'text-ac')}>↘ {children}</div>
}

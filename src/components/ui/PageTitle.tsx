import type { CSSProperties, ReactNode } from 'react'
import { Crumb } from '@/components/ui/Crumb'

interface PageTitleProps {
  crumb: string
  title: string
  accent: string
  children: ReactNode
}

export function PageTitle({ crumb, title, accent, children }: PageTitleProps) {
  // The longest word drives the font size so it never spills out of its column.
  const titleStyle = {
    '--title-chars': Math.max(title.length, accent.length),
  } as CSSProperties

  return (
    <section className="py-8 lg:py-12">
      <div className="container-site grid items-end gap-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-6">
        <div className="@container">
          <Crumb>{crumb}</Crumb>
          <h1
            className="headline text-[length:min(clamp(56px,12vw,160px),calc(100cqi/(var(--title-chars)*0.5)))]"
            style={titleStyle}
          >
            {title}
            <br />
            <span className="text-ac">{accent}</span>
          </h1>
        </div>
        <p className="m-0 max-w-[30em] text-mu">{children}</p>
      </div>
    </section>
  )
}

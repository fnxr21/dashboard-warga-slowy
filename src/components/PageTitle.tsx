import type { ReactNode } from 'react'

interface PageTitleProps {
  crumb: string
  title: string
  accent: string
  children: ReactNode
}

export function PageTitle({ crumb, title, accent, children }: PageTitleProps) {
  return (
    <section className="ptitle">
      <div className="wrap">
        <div>
          <div className="mono crumb">↘ {crumb}</div>
          <h1 className="big">
            {title}
            <br />
            <span className="g">{accent}</span>
          </h1>
        </div>
        <p className="mu">{children}</p>
      </div>
    </section>
  )
}

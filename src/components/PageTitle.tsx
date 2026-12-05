import type { CSSProperties, ReactNode } from 'react'

interface PageTitleProps {
  crumb: string
  title: string
  accent: string
  children: ReactNode
}

export function PageTitle({ crumb, title, accent, children }: PageTitleProps) {
  const titleStyle = {
    '--title-chars': Math.max(title.length, accent.length),
  } as CSSProperties

  return (
    <section className="ptitle">
      <div className="wrap">
        <div className="title-col">
          <div className="mono crumb">↘ {crumb}</div>
          <h1 className="big" style={titleStyle}>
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

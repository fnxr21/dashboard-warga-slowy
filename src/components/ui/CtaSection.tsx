import type { ReactNode } from 'react'
import { Crumb } from '@/components/ui/Crumb'
import { Section } from '@/components/ui/Section'
import { Stamp } from '@/components/ui/Stamp'

interface CtaSectionProps {
  crumb?: string
  /** First headline line. */
  title: string
  /** Second headline line, in the accent colour. */
  accent: string
  /** Optional supporting paragraph under the headline. */
  children?: ReactNode
  stamp: { href: string; lines: [string, string] }
}

/** Closing band: huge two-line headline on the left, a stamp-style link on the right. */
export function CtaSection({ crumb, title, accent, children, stamp }: CtaSectionProps) {
  return (
    <Section inner="grid items-end gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,0.55fr)]">
      <div>
        {crumb && <Crumb>{crumb}</Crumb>}
        <h2 className="headline text-[clamp(54px,9vw,128px)]">
          {title}
          <span className="block text-ac">{accent}</span>
        </h2>
        {children && <p className="mt-4.5 mb-0 max-w-[34em] text-mu">{children}</p>}
      </div>
      <Stamp href={stamp.href} lines={stamp.lines} />
    </Section>
  )
}

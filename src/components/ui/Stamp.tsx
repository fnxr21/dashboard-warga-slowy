import { SmartLink } from '@/components/ui/SmartLink'

interface StampProps {
  /** Internal route (starts with `/`) or external URL. */
  href: string
  lines: [string, string]
}

export function Stamp({ href, lines }: StampProps) {
  return (
    <SmartLink
      href={href}
      className="flex min-h-42.5 flex-col justify-between gap-6 bg-acid p-4 text-ink no-underline transition-transform duration-150 hover:-rotate-2 md:aspect-3/4 md:min-h-0"
    >
      <span className="font-sans text-[22px] font-bold">↗</span>
      <b className="border-3 border-ink p-2 font-display text-[clamp(28px,3vw,40px)]/[0.95] font-normal uppercase">
        {lines[0]}
        <br />
        {lines[1]}
      </b>
      <i className="tape-stripe block h-2.5" />
    </SmartLink>
  )
}

import clsx from 'clsx'
import type { ReactNode } from 'react'
import { SmartLink, type SmartLinkProps } from './SmartLink'

const VARIANTS = {
  outline: 'border-cr',
  accent: 'border-ac bg-ac text-ink',
  ink: 'border-ink bg-ink text-paper',
} as const

type ButtonLinkProps = SmartLinkProps & { variant?: keyof typeof VARIANTS }

export function ButtonLink({ variant = 'outline', className, ...rest }: ButtonLinkProps) {
  return (
    <SmartLink
      className={clsx(
        'inline-flex min-h-12 grow nudge items-center justify-center gap-2.5 border px-5 font-mono text-[13px] font-bold uppercase no-underline xs:grow-0',
        VARIANTS[variant],
        className,
      )}
      {...rest}
    />
  )
}

export function ButtonRow({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={clsx('flex flex-wrap gap-2.5', className)}>{children}</div>
}

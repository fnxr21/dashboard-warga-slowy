import type { ComponentProps } from 'react'
import { Link } from 'react-router'

export type SmartLinkProps = Omit<ComponentProps<'a'>, 'href'> & {
  /** Internal route (starts with `/`) or external URL. */
  href: string
}

/** Renders a router `Link` for internal paths and a plain anchor for external URLs. */
export function SmartLink({ href, ...rest }: SmartLinkProps) {
  return href.startsWith('/') ? <Link to={href} {...rest} /> : <a href={href} {...rest} />
}

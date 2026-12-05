import { Link } from 'react-router'

interface StampProps {
  /** Internal route (starts with `/`) or external URL. */
  href: string
  lines: [string, string]
}

export function Stamp({ href, lines }: StampProps) {
  const content = (
    <>
      <span className="arrow">↗</span>
      <b>
        {lines[0]}
        <br />
        {lines[1]}
      </b>
      <i />
    </>
  )

  return href.startsWith('/') ? (
    <Link className="stamp" to={href}>
      {content}
    </Link>
  ) : (
    <a className="stamp" href={href}>
      {content}
    </a>
  )
}

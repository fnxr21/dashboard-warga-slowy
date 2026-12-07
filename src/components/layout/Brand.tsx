import { Link } from 'react-router'
import { Logo } from '@/components/ui/Icons'
import { ROUTES } from '@/data/nav'

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      to={ROUTES.home}
      onClick={onClick}
      className="flex items-center gap-2.5 font-display text-xl/none tracking-[0.02em] uppercase no-underline sm:text-[22px]"
    >
      <Logo />
      Warga Slowy
    </Link>
  )
}

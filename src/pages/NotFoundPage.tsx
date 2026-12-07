import { Link } from 'react-router'
import { PageTitle } from '@/components/ui/PageTitle'
import { ROUTES } from '@/data/nav'

export default function NotFoundPage() {
  return (
    <>
      <PageTitle crumb="404" title="Nyasar" accent="ya?">
        Halaman yang kamu cari tidak ada. Pelan-pelan, balik dulu ke{' '}
        <Link to={ROUTES.home}>beranda</Link>.
      </PageTitle>
    </>
  )
}

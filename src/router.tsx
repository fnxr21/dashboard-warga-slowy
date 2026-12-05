import { createBrowserRouter } from 'react-router'
import { Layout } from '@/components/layout/Layout'
import { ROUTES } from '@/data/nav'
import FaqPage from '@/pages/FaqPage'
import HomePage from '@/pages/HomePage'
import KomunitasPage from '@/pages/KomunitasPage'
import KontribusiPage from '@/pages/KontribusiPage'
import MateriPage from '@/pages/MateriPage'
import NotFoundPage from '@/pages/NotFoundPage'
import TentangPage from '@/pages/TentangPage'

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: ROUTES.home, element: <HomePage /> },
      { path: ROUTES.tentang, element: <TentangPage /> },
      { path: ROUTES.materi, element: <MateriPage /> },
      { path: ROUTES.komunitas, element: <KomunitasPage /> },
      { path: ROUTES.kontribusi, element: <KontribusiPage /> },
      { path: ROUTES.faq, element: <FaqPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

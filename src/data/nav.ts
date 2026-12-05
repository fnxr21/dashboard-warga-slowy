export const ROUTES = {
  home: '/',
  tentang: '/tentang',
  materi: '/materi',
  komunitas: '/komunitas',
  kontribusi: '/kontribusi',
  faq: '/faq',
} as const

export const NAV_ITEMS: ReadonlyArray<{ to: string; label: string }> = [
  { to: ROUTES.home, label: 'Beranda' },
  { to: ROUTES.tentang, label: 'Tentang' },
  { to: ROUTES.materi, label: 'Materi' },
  { to: ROUTES.komunitas, label: 'Komunitas' },
  { to: ROUTES.kontribusi, label: 'Kontribusi' },
  { to: ROUTES.faq, label: 'FAQ' },
]

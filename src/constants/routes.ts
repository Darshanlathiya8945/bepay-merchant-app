export const ROUTES = {
  dashboard: '/',
  transactions: '/transactions',
  transactionDetail: (id: string) => `/transactions/${id}`,
  paymentLinks: '/payment-links',
  createPaymentLink: '/payment-links/create',
  paymentLinkDetail: (id: string) => `/payment-links/${id}`,
  customerPayment: (id: string) => `/pay/${id}`,
} as const

export const NAV_ITEMS = [
  { label: 'Dashboard', path: ROUTES.dashboard },
  { label: 'Transactions', path: ROUTES.transactions },
  { label: 'Payment Links', path: ROUTES.paymentLinks },
  { label: 'Create Payment Link', path: ROUTES.createPaymentLink },
] as const

export function isNavItemActive(path: string, pathname: string): boolean {
  if (path === ROUTES.dashboard) return pathname === ROUTES.dashboard
  if (path === ROUTES.paymentLinks) {
    return (
      pathname === ROUTES.paymentLinks ||
      (pathname.startsWith('/payment-links/') &&
        pathname !== ROUTES.createPaymentLink)
    )
  }
  if (path === ROUTES.createPaymentLink) return pathname === ROUTES.createPaymentLink
  return pathname === path || pathname.startsWith(`${path}/`)
}


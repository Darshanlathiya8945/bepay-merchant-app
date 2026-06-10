import { lazy, Suspense, type ReactNode } from 'react'
import {
  createBrowserRouter,
  RouterProvider,
  useLocation,
  useRouteError,
  isRouteErrorResponse,
} from 'react-router-dom'
import { DashboardLayout } from '@/layouts/DashboardLayout'
import { ErrorFallbackPage } from '@/pages/ErrorFallbackPage'
import {
  DashboardSkeleton,
  FormSkeleton,
  TableSkeleton,
  DetailSkeleton,
} from '@/components/ui/Skeletons'

const DashboardPage = lazy(() => import('@/pages/DashboardPage'))
const TransactionsPage = lazy(() => import('@/pages/TransactionsPage'))
const TransactionDetailPage = lazy(() => import('@/pages/TransactionDetailPage'))
const PaymentLinksPage = lazy(() => import('@/pages/PaymentLinksPage'))
const CreatePaymentLinkPage = lazy(
  () => import('@/pages/CreatePaymentLink/CreatePaymentLinkPage'),
)
const PaymentLinkDetailPage = lazy(() => import('@/pages/PaymentLinkDetailPage'))
const CustomerPaymentPage = lazy(() => import('@/pages/CustomerPaymentPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

const PAGE_TITLES: Record<string, string> = {
  '/': 'Dashboard',
  '/transactions': 'Payment History',
  '/payment-links': 'Payment Links',
  '/payment-links/create': 'Create Payment Tools',
}

function getPageTitle(pathname: string): string {
  if (pathname.startsWith('/transactions/')) return 'Transaction Details'
  if (
    pathname.startsWith('/payment-links/') &&
    pathname !== '/payment-links/create'
  ) {
    return 'Payment Link Details'
  }
  return PAGE_TITLES[pathname] ?? 'BePay Merchant'
}

function PageShell({
  title,
  fallback,
  children,
}: {
  title?: string
  fallback: ReactNode
  children: ReactNode
}) {
  const location = useLocation()
  const pageTitle = title ?? getPageTitle(location.pathname)

  return (
    <DashboardLayout title={pageTitle}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </DashboardLayout>
  )
}

function RouteErrorElement() {
  const error = useRouteError()
  const message =
    isRouteErrorResponse(error)
      ? error.statusText || error.data?.message
      : error instanceof Error
        ? error.message
        : 'Unknown error'

  return (
    <ErrorFallbackPage
      error={new Error(String(message))}
      onRetry={() => window.location.reload()}
    />
  )
}

export const router = createBrowserRouter([
  {
    path: '/pay/:id',
    element: (
      <Suspense fallback={<DetailSkeleton />}>
        <CustomerPaymentPage />
      </Suspense>
    ),
  },
  {
    path: '/',
    errorElement: <RouteErrorElement />,
    children: [
      {
        index: true,
        element: (
          <PageShell fallback={<DashboardSkeleton />}>
            <DashboardPage />
          </PageShell>
        ),
      },
      {
        path: 'transactions',
        element: (
          <PageShell fallback={<TableSkeleton />}>
            <TransactionsPage />
          </PageShell>
        ),
      },
      {
        path: 'transactions/:id',
        element: (
          <PageShell fallback={<DetailSkeleton />}>
            <TransactionDetailPage />
          </PageShell>
        ),
      },
      {
        path: 'payment-links',
        element: (
          <PageShell fallback={<TableSkeleton />}>
            <PaymentLinksPage />
          </PageShell>
        ),
      },
      {
        path: 'payment-links/create',
        element: (
          <PageShell fallback={<FormSkeleton />}>
            <CreatePaymentLinkPage />
          </PageShell>
        ),
      },
      {
        path: 'payment-links/:id',
        element: (
          <PageShell fallback={<DetailSkeleton />}>
            <PaymentLinkDetailPage />
          </PageShell>
        ),
      },
      {
        path: '*',
        element: (
          <Suspense fallback={<DashboardSkeleton />}>
            <NotFoundPage />
          </Suspense>
        ),
      },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}

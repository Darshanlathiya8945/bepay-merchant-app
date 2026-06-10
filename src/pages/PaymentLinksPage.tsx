import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { usePaymentLinks } from '@/hooks/usePaymentLinks'
import { useToast } from '@/hooks/useToast'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { TableSkeleton } from '@/components/ui/Skeletons'
import { ErrorState } from '@/components/ui/ErrorState'
import { EmptyState } from '@/components/ui/EmptyState'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeaderCell,
  DataTableRow,
} from '@/components/ui/DataTable'
import { formatTokenAmount } from '@/utils/currency'
import { formatDateTime } from '@/utils/date'
import { ROUTES } from '@/constants/routes'
import { NETWORK_LABELS } from '@/constants/currencies'
import type { PaymentLinkStatus } from '@/types'
import { refetchWithToast } from '@/utils/refetchWithToast'

const STATUS_OPTIONS: { value: PaymentLinkStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'active', label: 'Active' },
  { value: 'paid', label: 'Paid' },
  { value: 'expired', label: 'Expired' },
]

export default function PaymentLinksPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<PaymentLinkStatus | 'all'>('all')
  const [searchInput, setSearchInput] = useState('')
  const debouncedSearchInput = useDebouncedValue(searchInput, 300)

  const { data, isLoading, isError, refetch } = usePaymentLinks({
    page,
    limit: 8,
    search,
    status,
  })

  useEffect(() => {
    setSearch(debouncedSearchInput.trim())
    setPage(1)
  }, [debouncedSearchInput])

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault()
    setSearch(searchInput.trim())
    setPage(1)
  }

  if (isLoading) return <TableSkeleton />

  if (isError) {
    return (
      <ErrorState
        title="Failed to load payment links"
        onRetry={() =>
          refetchWithToast(refetch, showToast, 'Payment links loaded successfully')
        }
      />
    )
  }

  const paymentLinks = data?.data ?? []
  const totalPages = data?.totalPages ?? 1

  return (
    <div className="space-y-6">
      <div>
        <h2 className="bepay-section-title">Payment Links</h2>
        <p className="mt-1 text-sm text-bepay-text-muted">
          Search, filter and manage your active payment links.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <form onSubmit={handleSearch} className="relative flex-1">
          <label htmlFor="payment-links-search" className="sr-only">
            Search payment links
          </label>
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-bepay-text-muted"
            aria-hidden
          />
          <input
            id="payment-links-search"
            type="search"
            placeholder="Search by title or external reference…"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full rounded-bepay-input border border-bepay-border-input bg-bepay-panel py-2.5 pl-10 pr-4 text-sm text-bepay-text"
          />
        </form>
        <div className="space-y-1.5">
          <label
            htmlFor="payment-links-status"
            className="block text-xs font-medium text-bepay-text-muted"
          >
            Status
          </label>
          <select
            id="payment-links-status"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as PaymentLinkStatus | 'all')
              setPage(1)
            }}
            className="rounded-bepay-input border border-bepay-border-input bg-bepay-panel px-3 py-2.5 text-sm text-bepay-text"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {paymentLinks.length === 0 ? (
        <EmptyState
          title="No payment links found"
          description={
            search || status !== 'all'
              ? 'Try adjusting your search or filters.'
              : 'Create a payment link to start accepting crypto payments.'
          }
          actionText="Create Payment Link"
          onAction={() => navigate(ROUTES.createPaymentLink)}
        />
      ) : (
        <>
          <div className="hidden lg:block">
            <Card className="overflow-hidden p-0 shadow-none">
              <DataTable className="rounded-none border-0" caption="Payment links">
                <DataTableHead>
                  <DataTableHeaderCell>Title</DataTableHeaderCell>
                  <DataTableHeaderCell>Amount</DataTableHeaderCell>
                  <DataTableHeaderCell>Currency</DataTableHeaderCell>
                  <DataTableHeaderCell>Network</DataTableHeaderCell>
                  <DataTableHeaderCell>Status</DataTableHeaderCell>
                  <DataTableHeaderCell>Created Date</DataTableHeaderCell>
                  <DataTableHeaderCell>Expiry Date</DataTableHeaderCell>
                  <DataTableHeaderCell>External Reference</DataTableHeaderCell>
                  <DataTableHeaderCell>
                    <span className="sr-only">Actions</span>
                  </DataTableHeaderCell>
                </DataTableHead>
                <DataTableBody>
                  {paymentLinks.map((link) => (
                    <DataTableRow
                      key={link.id}
                      onClick={() => navigate(ROUTES.paymentLinkDetail(link.id))}
                    >
                      <DataTableCell className="max-w-[180px] truncate font-medium">
                        {link.title}
                      </DataTableCell>
                      <DataTableCell>{link.amount}</DataTableCell>
                      <DataTableCell>{link.currency}</DataTableCell>
                      <DataTableCell>{NETWORK_LABELS[link.network]}</DataTableCell>
                      <DataTableCell>
                        <StatusBadge status={link.status} />
                      </DataTableCell>
                      <DataTableCell className="text-bepay-text-muted">
                        {formatDateTime(link.createdAt)}
                      </DataTableCell>
                      <DataTableCell className="text-bepay-text-muted">
                        {formatDateTime(link.expiresAt)}
                      </DataTableCell>
                      <DataTableCell>{link.externalReference ?? '—'}</DataTableCell>
                      <DataTableCell>
                        <span className="text-sm font-medium text-bepay-success">
                          View Details
                        </span>
                      </DataTableCell>
                    </DataTableRow>
                  ))}
                </DataTableBody>
              </DataTable>
            </Card>
          </div>

          <div className="space-y-3 lg:hidden">
            {paymentLinks.map((link) => (
              <Link
                key={link.id}
                to={ROUTES.paymentLinkDetail(link.id)}
                className="block touch-manipulation rounded-bepay-card border border-bepay-border-subtle bg-bepay-panel p-4 active:bg-bepay-muted"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-medium text-bepay-text">{link.title}</h3>
                    <p className="mt-0.5 text-sm text-bepay-text-muted">
                      {formatTokenAmount(link.amount, link.currency)}
                    </p>
                  </div>
                  <StatusBadge status={link.status} />
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <dt className="text-bepay-text-muted">Network</dt>
                    <dd className="font-medium">{NETWORK_LABELS[link.network]}</dd>
                  </div>
                  <div>
                    <dt className="text-bepay-text-muted">Reference</dt>
                    <dd className="font-medium">{link.externalReference ?? '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-bepay-text-muted">Created</dt>
                    <dd className="font-medium">{formatDateTime(link.createdAt)}</dd>
                  </div>
                  <div>
                    <dt className="text-bepay-text-muted">Expires</dt>
                    <dd className="font-medium">{formatDateTime(link.expiresAt)}</dd>
                  </div>
                </dl>
                <span className="mt-3 inline-block text-sm font-medium text-bepay-success">
                  View Details →
                </span>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              className="flex items-center justify-between"
              aria-label="Payment links pagination"
            >
              <p className="text-sm text-bepay-text-muted">
                Page {page} of {totalPages} · {data?.total} total
              </p>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden />
                </Button>
              </div>
            </nav>
          )}
        </>
      )}
    </div>
  )
}

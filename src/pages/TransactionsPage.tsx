import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { useTransactions } from '@/hooks/useTransactions'
import { useToast } from '@/hooks/useToast'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { TableSkeleton } from '@/components/ui/Skeletons'
import { ErrorState } from '@/components/ui/ErrorState'
import { EmptyState } from '@/components/ui/EmptyState'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { Button } from '@/components/ui/Button'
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
import type { TransactionStatus } from '@/types'
import { refetchWithToast } from '@/utils/refetchWithToast'

const STATUS_OPTIONS: { value: TransactionStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'failed', label: 'Failed' },
  { value: 'expired', label: 'Expired' },
]

export default function TransactionsPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const { showToast } = useToast()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState(() => searchParams.get('search') ?? '')
  const [status, setStatus] = useState<TransactionStatus | 'all'>('all')
  const [searchInput, setSearchInput] = useState(() => searchParams.get('search') ?? '')
  const debouncedSearchInput = useDebouncedValue(searchInput, 300)

  const { data, isLoading, isError, refetch } = useTransactions({
    page,
    limit: 8,
    search,
    status,
  })

  useEffect(() => {
    setSearch(debouncedSearchInput.trim())
    setPage(1)
  }, [debouncedSearchInput])

  useEffect(() => {
    const query = search.trim()
    if (query) {
      setSearchParams({ search: query }, { replace: true })
      return
    }

    if (searchParams.has('search')) {
      setSearchParams({}, { replace: true })
    }
  }, [search, searchParams, setSearchParams])

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault()
    setSearch(searchInput.trim())
    setPage(1)
  }

  if (isLoading) return <TableSkeleton />

  if (isError) {
    return (
      <ErrorState
        title="Failed to load transactions"
        onRetry={() =>
          refetchWithToast(refetch, showToast, 'Transactions loaded successfully')
        }
      />
    )
  }

  const transactions = data?.data ?? []
  const totalPages = data?.totalPages ?? 1

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <form onSubmit={handleSearch} className="relative flex-1">
          <label htmlFor="transactions-search" className="sr-only">
            Search transactions
          </label>
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-bepay-text-muted"
            aria-hidden
          />
          <input
            id="transactions-search"
            type="search"
            placeholder="Search by ID, title, or reference…"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            className="w-full rounded-bepay-input border border-bepay-border-input bg-bepay-panel py-2.5 pl-10 pr-4 text-sm text-bepay-text"
          />
        </form>
        <div className="space-y-1.5">
          <label htmlFor="transactions-status" className="block text-xs font-medium text-bepay-text-muted">
            Status
          </label>
          <select
            id="transactions-status"
            value={status}
            onChange={(event) => {
              setStatus(event.target.value as TransactionStatus | 'all')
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

      {transactions.length === 0 ? (
        <EmptyState
          title="No transactions found"
          description={
            search || status !== 'all'
              ? 'Try adjusting your search or filters.'
              : 'Transactions will appear here once you receive payments.'
          }
        />
      ) : (
        <>
          <div className="hidden md:block">
            <DataTable caption="Transactions">
              <DataTableHead>
                <DataTableHeaderCell>Transaction ID</DataTableHeaderCell>
                <DataTableHeaderCell>Title</DataTableHeaderCell>
                <DataTableHeaderCell>Amount</DataTableHeaderCell>
                <DataTableHeaderCell>Network</DataTableHeaderCell>
                <DataTableHeaderCell>Status</DataTableHeaderCell>
                <DataTableHeaderCell>Created At</DataTableHeaderCell>
                <DataTableHeaderCell>
                  <span className="sr-only">Actions</span>
                </DataTableHeaderCell>
              </DataTableHead>
              <DataTableBody>
                {transactions.map((tx) => (
                  <DataTableRow
                    key={tx.id}
                    onClick={() => navigate(ROUTES.transactionDetail(tx.id))}
                  >
                    <DataTableCell>
                      <span className="font-mono text-xs">{tx.id}</span>
                    </DataTableCell>
                    <DataTableCell className="max-w-[180px] truncate">
                      {tx.title}
                    </DataTableCell>
                    <DataTableCell>
                      {formatTokenAmount(tx.amount, tx.currency)}
                    </DataTableCell>
                    <DataTableCell>{NETWORK_LABELS[tx.network]}</DataTableCell>
                    <DataTableCell>
                      <StatusBadge status={tx.status} />
                    </DataTableCell>
                    <DataTableCell>{formatDateTime(tx.createdAt)}</DataTableCell>
                    <DataTableCell>
                      <span className="text-sm font-medium text-bepay-success">
                        View Details
                      </span>
                    </DataTableCell>
                  </DataTableRow>
                ))}
              </DataTableBody>
            </DataTable>
          </div>

          <div className="space-y-3 md:hidden">
            {transactions.map((tx) => (
              <Link
                key={tx.id}
                to={ROUTES.transactionDetail(tx.id)}
                className="block touch-manipulation rounded-bepay-card border border-bepay-border-subtle bg-bepay-panel p-4 active:bg-bepay-muted"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-bepay-text">{tx.title}</p>
                    <p className="mt-0.5 font-mono text-xs text-bepay-text-muted">
                      {tx.id}
                    </p>
                  </div>
                  <StatusBadge status={tx.status} />
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <dt className="text-bepay-text-muted">Amount</dt>
                    <dd className="font-medium">
                      {formatTokenAmount(tx.amount, tx.currency)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-bepay-text-muted">Network</dt>
                    <dd className="font-medium">{NETWORK_LABELS[tx.network]}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-bepay-text-muted">Created</dt>
                    <dd className="font-medium">{formatDateTime(tx.createdAt)}</dd>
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
              aria-label="Transactions pagination"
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
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </nav>
          )}
        </>
      )}
    </div>
  )
}

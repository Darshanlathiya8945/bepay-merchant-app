import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  RefreshCw,
  Wallet,
  XCircle,
} from 'lucide-react'
import { useDashboard } from '@/hooks/useDashboard'
import { useToast } from '@/hooks/useToast'
import { StatCard, Card } from '@/components/ui/Card'
import { DashboardSkeleton } from '@/components/ui/Skeletons'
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
import { formatUSD, formatTokenAmount } from '@/utils/currency'
import { formatDateTime } from '@/utils/date'
import { ROUTES } from '@/constants/routes'
import { NETWORK_LABELS } from '@/constants/currencies'
import { refetchWithToast } from '@/utils/refetchWithToast'

export default function DashboardPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')

  const { data, isLoading, isError, refetch, isFetching } = useDashboard({
    from: dateFrom || undefined,
    to: dateTo || undefined,
  })

  if (isLoading) return <DashboardSkeleton />

  if (isError) {
    return (
      <ErrorState
        title="Failed to load dashboard"
        description="We couldn't fetch your dashboard summary."
        onRetry={() =>
          refetchWithToast(refetch, showToast, 'Dashboard loaded successfully')
        }
      />
    )
  }

  if (!data) return null

  return (
    <div className="space-y-8">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label
              htmlFor="date-from"
              className="block text-xs font-medium text-bepay-text-muted"
            >
              From
            </label>
            <input
              id="date-from"
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="mt-1 rounded-bepay-input border border-bepay-border-input bg-bepay-panel px-3 py-2 text-sm text-bepay-text"
            />
          </div>
          <div>
            <label
              htmlFor="date-to"
              className="block text-xs font-medium text-bepay-text-muted"
            >
              To
            </label>
            <input
              id="date-to"
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="mt-1 rounded-bepay-input border border-bepay-border-input bg-bepay-panel px-3 py-2 text-sm text-bepay-text"
            />
          </div>
        </div>
        <Button
          variant="outline"
          onClick={() =>
            refetchWithToast(refetch, showToast, 'Dashboard refreshed')
          }
          disabled={isFetching}
          aria-busy={isFetching}
        >
          <RefreshCw className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} aria-hidden />
          Refresh
        </Button>
      </div>

      {/* Metric cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Received"
          value={formatUSD(data.totalReceived)}
          icon={<Wallet className="h-5 w-5" />}
        />
        <StatCard
          title="Successful Payments"
          value={data.successfulPayments}
          icon={<CheckCircle2 className="h-5 w-5 text-bepay-success" />}
        />
        <StatCard
          title="Pending Payments"
          value={data.pendingPayments}
          icon={<Clock className="h-5 w-5 text-bepay-warning" />}
        />
        <StatCard
          title="Failed or Expired Payments"
          value={data.failedPayments}
          icon={<XCircle className="h-5 w-5 text-bepay-error" />}
        />
      </div>

      {/* Recent transactions */}
      <Card className="rounded-bepay-card border-bepay-border-subtle p-0 shadow-none">
        <div className="flex items-center justify-between border-b border-bepay-border-subtle px-5 py-4">
          <h2 className="bepay-section-title">Recent Transactions</h2>
          <Link
            to={ROUTES.transactions}
            className="inline-flex items-center gap-1 text-sm font-medium text-bepay-success hover:text-bepay-success-dark"
          >
            View all
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        {data.recentTransactions.length === 0 ? (
          <div className="p-5">
            <EmptyState
              title="No transactions yet"
              description="Transactions will appear here once payments are received."
              actionText="Create Payment Link"
              onAction={() => navigate(ROUTES.createPaymentLink)}
            />
          </div>
        ) : (
          <DataTable className="rounded-none border-0">
            <DataTableHead>
              <DataTableHeaderCell>ID</DataTableHeaderCell>
              <DataTableHeaderCell>Title</DataTableHeaderCell>
              <DataTableHeaderCell>Amount</DataTableHeaderCell>
              <DataTableHeaderCell>Network</DataTableHeaderCell>
              <DataTableHeaderCell>Status</DataTableHeaderCell>
              <DataTableHeaderCell className="hidden sm:table-cell">Created</DataTableHeaderCell>
            </DataTableHead>
            <DataTableBody>
              {data.recentTransactions.map((tx) => (
                <DataTableRow
                  key={tx.id}
                  onClick={() => navigate(ROUTES.transactionDetail(tx.id))}
                >
                  <DataTableCell>
                    <span className="font-mono text-xs text-bepay-success">
                      {tx.id.slice(0, 12)}…
                    </span>
                  </DataTableCell>
                  <DataTableCell className="max-w-[160px] truncate font-medium">
                    {tx.title}
                  </DataTableCell>
                  <DataTableCell>
                    {formatTokenAmount(tx.amount, tx.currency)}
                  </DataTableCell>
                  <DataTableCell>{NETWORK_LABELS[tx.network]}</DataTableCell>
                  <DataTableCell>
                    <StatusBadge status={tx.status} />
                  </DataTableCell>
                  <DataTableCell className="hidden sm:table-cell text-bepay-text-muted">
                    {formatDateTime(tx.createdAt)}
                  </DataTableCell>
                </DataTableRow>
              ))}
            </DataTableBody>
          </DataTable>
        )}
      </Card>
    </div>
  )
}

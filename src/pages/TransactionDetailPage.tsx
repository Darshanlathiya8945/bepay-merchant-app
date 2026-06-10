import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { useTransaction } from '@/hooks/useTransaction'
import { useToast } from '@/hooks/useToast'
import { DetailSkeleton } from '@/components/ui/Skeletons'
import { ErrorState } from '@/components/ui/ErrorState'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { Card } from '@/components/ui/Card'
import { DetailRow } from '@/components/ui/DataTable'
import { formatTokenAmount } from '@/utils/currency'
import { formatDateTime } from '@/utils/date'
import { ROUTES } from '@/constants/routes'
import { NETWORK_LABELS } from '@/constants/currencies'
import { refetchWithToast } from '@/utils/refetchWithToast'

export default function TransactionDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { showToast } = useToast()
  const { data: transaction, isLoading, isError, refetch } = useTransaction(id)

  if (isLoading) return <DetailSkeleton />

  if (isError || !transaction) {
    return (
      <ErrorState
        title="Transaction not found"
        description="This transaction may have been removed or the ID is invalid."
        onRetry={() =>
          refetchWithToast(refetch, showToast, 'Transaction loaded successfully')
        }
      />
    )
  }

  return (
    <div className="space-y-6">
      <Link
        to={ROUTES.transactions}
        className="inline-flex items-center gap-2 text-sm font-medium text-bepay-text-muted hover:text-bepay-text"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to Payment History
      </Link>

      <div className="flex flex-wrap items-center gap-3">
        <h2 className="bepay-section-title font-mono text-lg">{transaction.id}</h2>
        <StatusBadge status={transaction.status} />
      </div>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-bepay-text">
          Transaction Details
        </h3>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <DetailRow
            label="Amount"
            value={formatTokenAmount(transaction.amount, transaction.currency)}
          />
          <DetailRow label="Currency" value={transaction.currency} />
          <DetailRow
            label="Network"
            value={NETWORK_LABELS[transaction.network]}
          />
          <DetailRow
            label="Status"
            value={<StatusBadge status={transaction.status} />}
          />
          <DetailRow
            label="Created Date"
            value={formatDateTime(transaction.createdAt)}
          />
          <DetailRow
            label="Paid Date"
            value={formatDateTime(transaction.paidAt)}
          />
          <DetailRow label="Reference ID" value={transaction.referenceId} />
          <DetailRow
            label="Associated Payment Link"
            value={
              transaction.paymentLinkId ? (
                <Link
                  to={ROUTES.paymentLinkDetail(transaction.paymentLinkId)}
                  className="inline-flex items-center gap-1 text-bepay-success hover:underline"
                >
                  {transaction.paymentLinkId}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </Link>
              ) : (
                '—'
              )
            }
          />
        </dl>
      </Card>
    </div>
  )
}

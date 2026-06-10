import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { usePaymentLink } from '@/hooks/usePaymentLink'
import { useToast } from '@/hooks/useToast'
import { useTransaction } from '@/hooks/useTransaction'
import { DetailSkeleton } from '@/components/ui/Skeletons'
import { ErrorState } from '@/components/ui/ErrorState'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { CopyButton } from '@/components/ui/CopyButton'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { DetailRow } from '@/components/ui/DataTable'
import { formatTokenAmount } from '@/utils/currency'
import { formatDateTime } from '@/utils/date'
import { ROUTES } from '@/constants/routes'
import { NETWORK_LABELS } from '@/constants/currencies'
import { refetchWithToast } from '@/utils/refetchWithToast'

export default function PaymentLinkDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { showToast } = useToast()
  const { data: link, isLoading, isError, refetch } = usePaymentLink(id)
  const { data: transaction } = useTransaction(link?.transactionId ?? undefined)

  if (isLoading) return <DetailSkeleton />

  if (isError || !link) {
    return (
      <ErrorState
        title="Payment link not found"
        description="This payment link may have been removed or the ID is invalid."
        onRetry={() =>
          refetchWithToast(refetch, showToast, 'Payment link loaded successfully')
        }
      />
    )
  }

  return (
    <div className="space-y-6">
      <Link
        to={ROUTES.paymentLinks}
        className="inline-flex items-center gap-2 text-sm font-medium text-bepay-text-muted hover:text-bepay-text"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to Payment Links
      </Link>

      <div className="flex flex-wrap items-center gap-3">
        <h2 className="bepay-section-title">{link.title}</h2>
        <StatusBadge status={link.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <h3 className="text-sm font-semibold text-bepay-text">Payment Details</h3>
          <dl className="grid gap-3 sm:grid-cols-2">
            <DetailRow
              label="Amount"
              value={formatTokenAmount(link.amount, link.currency)}
            />
            <DetailRow label="Currency" value={link.currency} />
            <DetailRow label="Network" value={NETWORK_LABELS[link.network]} />
            <DetailRow label="Status" value={<StatusBadge status={link.status} />} />
            <DetailRow label="Created" value={formatDateTime(link.createdAt)} />
            <DetailRow label="Expires" value={formatDateTime(link.expiresAt)} />
          </dl>
          {link.description && (
            <div>
              <p className="text-xs font-medium uppercase text-bepay-text-muted">
                Description
              </p>
              <p className="mt-1 text-sm text-bepay-text">{link.description}</p>
            </div>
          )}
          {link.externalReference && (
            <DetailRow label="External Reference" value={link.externalReference} />
          )}
        </Card>

        <Card className="flex flex-col items-center gap-4">
          <h3 className="self-start text-sm font-semibold text-bepay-text">
            Share Payment Link
          </h3>
          {link.status === 'active' && (
            <QRCodeSVG
              value={link.paymentUrl}
              size={160}
              level="M"
              aria-label="Payment link QR code"
            />
          )}
          <div className="w-full space-y-2">
            <code className="block truncate rounded-bepay-input bg-bepay-muted px-3 py-2 text-xs text-bepay-text">
              {link.paymentUrl}
            </code>
            <div className="flex flex-wrap gap-2">
              <CopyButton
                text={link.paymentUrl}
                label="Copy Payment URL"
                successMessage="Payment URL copied to clipboard"
              />
              <Link to={ROUTES.customerPayment(link.id)}>
                <Button variant="outline" size="sm">
                  Customer View
                </Button>
              </Link>
            </div>
          </div>
          {link.status === 'expired' && (
            <p className="text-sm text-bepay-text-muted" role="status">
              This payment link has expired and can no longer accept payments.
            </p>
          )}
          {link.status === 'paid' && (
            <p className="text-sm text-bepay-success" role="status">
              Payment has been received for this link.
            </p>
          )}
        </Card>
      </div>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-bepay-text">
          Transaction Information
        </h3>
        {transaction ? (
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <DetailRow label="Transaction ID" value={transaction.id} />
            <DetailRow
              label="Amount"
              value={formatTokenAmount(transaction.amount, transaction.currency)}
            />
            <DetailRow
              label="Status"
              value={<StatusBadge status={transaction.status} />}
            />
            <DetailRow label="Reference" value={transaction.referenceId} />
            <DetailRow label="Paid At" value={formatDateTime(transaction.paidAt)} />
            <DetailRow
              label="View"
              value={
                <Link
                  to={ROUTES.transactionDetail(transaction.id)}
                  className="inline-flex items-center gap-1 text-bepay-success hover:underline"
                >
                  View transaction
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </Link>
              }
            />
          </dl>
        ) : (
          <p className="rounded-bepay-input border border-dashed border-bepay-border-subtle bg-bepay-muted px-4 py-6 text-center text-sm text-bepay-text-muted" role="status">
            No payment has been received for this payment link yet.
          </p>
        )}
      </Card>
    </div>
  )
}

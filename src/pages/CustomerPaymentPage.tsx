import { useParams } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { Wallet } from 'lucide-react'
import { usePaymentLink } from '@/hooks/usePaymentLink'
import { useToast } from '@/hooks/useToast'
import { DetailSkeleton } from '@/components/ui/Skeletons'
import { ErrorState } from '@/components/ui/ErrorState'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { CopyButton } from '@/components/ui/CopyButton'
import { formatTokenAmount } from '@/utils/currency'
import { formatDateTime } from '@/utils/date'
import { NETWORK_LABELS } from '@/constants/currencies'
import { refetchWithToast } from '@/utils/refetchWithToast'

export default function CustomerPaymentPage() {
  const { id } = useParams<{ id: string }>()
  const { showToast } = useToast()
  const { data: link, isLoading, isError, refetch } = usePaymentLink(id)

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bepay-app p-6">
        <DetailSkeleton />
      </div>
    )
  }

  if (isError || !link) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bepay-app p-6">
        <ErrorState
          title="Payment link not found"
          description="This payment link may be invalid or has been removed."
          onRetry={() =>
            refetchWithToast(refetch, showToast, 'Payment link loaded successfully')
          }
        />
      </div>
    )
  }

  const isExpired = link.status === 'expired'
  const isPaid = link.status === 'paid'
  const isActive = link.status === 'active'

  return (
    <div className="min-h-screen bg-bepay-app">
      {/* Hero */}
      <header className="border-b border-bepay-border-dark px-6 py-5">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-bepay-button bg-bepay-card-dark">
            <Wallet className="h-5 w-5 text-bepay-text-inverse" aria-hidden />
          </div>
          <span className="text-lg font-semibold text-bepay-text-inverse">BePay</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10 sm:py-16">
        <div className="text-center">
          <h1 className="text-3xl font-medium leading-tight text-bepay-text-inverse sm:text-5xl sm:leading-tight">
            Complete your payment
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base text-bepay-text-on-dark-muted sm:text-lg">
            Send the exact amount below to complete your crypto payment securely.
          </p>
        </div>

        {/* Payment card */}
        <div className="mx-auto mt-10 max-w-md rounded-bepay-card border border-bepay-border-dark bg-bepay-sidebar p-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-bepay-text-inverse">{link.title}</h2>
            <StatusBadge status={link.status} />
          </div>

          <p className="mt-6 text-center text-3xl font-semibold text-bepay-text-inverse">
            {formatTokenAmount(link.amount, link.currency)}
          </p>
          <p className="mt-1 text-center text-sm text-bepay-text-subtle">
            {NETWORK_LABELS[link.network]}
          </p>

          {isActive && (
            <div className="mt-8 flex justify-center">
              <div className="rounded-bepay-card bg-bepay-panel p-4">
                <QRCodeSVG
                  value={link.paymentUrl}
                  size={180}
                  level="M"
                  aria-label="Payment QR code"
                />
              </div>
            </div>
          )}

          <div className="mt-6 space-y-3">
            <code className="block truncate rounded-bepay-input bg-bepay-sidebar-active px-3 py-2.5 text-xs text-bepay-text-subtle">
              {link.paymentUrl}
            </code>
            {isActive && (
              <div className="flex w-full justify-center">
                <CopyButton
                  text={link.paymentUrl}
                  label="Copy Payment URL"
                  successMessage="Payment URL copied to clipboard"
                />
              </div>
            )}
          </div>

          <dl className="mt-6 space-y-2 border-t border-bepay-border-dark pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-bepay-text-subtle">Expires</dt>
              <dd className="font-medium text-bepay-text-inverse">
                {formatDateTime(link.expiresAt)}
              </dd>
            </div>
            {link.externalReference && (
              <div className="flex justify-between">
                <dt className="text-bepay-text-subtle">Reference</dt>
                <dd className="font-medium text-bepay-text-inverse">
                  {link.externalReference}
                </dd>
              </div>
            )}
          </dl>

          {isExpired && (
            <p className="mt-4 rounded-bepay-input bg-bepay-sidebar-active px-4 py-3 text-center text-sm text-bepay-text-subtle" role="status">
              This payment link has expired and can no longer accept payments.
            </p>
          )}

          {isPaid && (
            <p className="mt-4 rounded-bepay-input bg-[#e8f5ec] px-4 py-3 text-center text-sm text-bepay-success" role="status">
              Payment received. Thank you!
            </p>
          )}
        </div>
      </main>
    </div>
  )
}

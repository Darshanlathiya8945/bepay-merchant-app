import { QRCodeSVG } from 'qrcode.react'
import { CheckCircle2 } from 'lucide-react'
import type { PaymentLink } from '@/types'
import { Card } from '@/components/ui/Card'
import { CopyButton } from '@/components/ui/CopyButton'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { formatTokenAmount } from '@/utils/currency'
import { formatDateTime } from '@/utils/date'
import { NETWORK_LABELS } from '@/constants/currencies'

interface PaymentLinkSuccessProps {
  paymentLink: PaymentLink
}

export function PaymentLinkSuccess({ paymentLink }: PaymentLinkSuccessProps) {
  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" aria-hidden />
        </div>
        <h2 className="text-xl font-semibold text-text">Payment Link Created</h2>
        <p className="mt-1 text-sm text-text-muted">
          Share this link with your customer to collect payment.
        </p>
      </div>

      <Card className="flex flex-col items-center gap-4">
        <QRCodeSVG
          value={paymentLink.paymentUrl}
          size={180}
          level="M"
          aria-label="Payment link QR code"
        />
        <div className="w-full space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
            Payment URL
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <code className="flex-1 truncate rounded-lg bg-slate-50 px-3 py-2 text-xs text-text">
              {paymentLink.paymentUrl}
            </code>
            <CopyButton
              text={paymentLink.paymentUrl}
              label="Copy URL"
              successMessage="Payment URL copied to clipboard"
            />
          </div>
        </div>
      </Card>

      <dl className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface px-4 py-3">
          <dt className="text-xs text-text-muted">Amount</dt>
          <dd className="mt-1 font-semibold">
            {formatTokenAmount(paymentLink.amount, paymentLink.currency)}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-surface px-4 py-3">
          <dt className="text-xs text-text-muted">Network</dt>
          <dd className="mt-1 font-semibold">
            {NETWORK_LABELS[paymentLink.network]}
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-surface px-4 py-3">
          <dt className="text-xs text-text-muted">Status</dt>
          <dd className="mt-1">
            <StatusBadge status={paymentLink.status} />
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-surface px-4 py-3">
          <dt className="text-xs text-text-muted">Expires</dt>
          <dd className="mt-1 font-semibold">
            {formatDateTime(paymentLink.expiresAt)}
          </dd>
        </div>
      </dl>
    </div>
  )
}

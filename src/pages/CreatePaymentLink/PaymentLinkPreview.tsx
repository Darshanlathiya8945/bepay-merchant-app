import { QRCodeSVG } from 'qrcode.react'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { formatTokenAmount } from '@/utils/currency'
import { formatDateTime } from '@/utils/date'
import { NETWORK_LABELS } from '@/constants/currencies'
import type { CryptoCurrency, CryptoNetwork } from '@/types'

interface PaymentLinkPreviewProps {
  title?: string
  amount?: string
  currency?: CryptoCurrency
  network?: CryptoNetwork
  expiresAt?: string
  paymentUrl?: string
}

export function PaymentLinkPreview({
  title = 'Payment Title',
  amount = '0.00',
  currency = 'USDC',
  network = 'ethereum',
  expiresAt,
  paymentUrl = 'https://pay.bepay.io/preview',
}: PaymentLinkPreviewProps) {
  const displayAmount =
    amount && Number.parseFloat(amount) > 0
      ? formatTokenAmount(amount, currency)
      : `0.00 ${currency}`

  return (
    <div className="flex h-full flex-col rounded-bepay-card border border-bepay-border-subtle bg-bepay-muted p-6">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-bepay-text-muted">
        Live Preview
      </h3>
      <p className="mt-1 text-xs text-bepay-text-muted">
        This is how your customer will see the payment link.
      </p>

      <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-bepay-card border border-bepay-border-subtle bg-bepay-panel p-6">
        <p className="text-center text-lg font-semibold text-bepay-text">
          {title || 'Payment Title'}
        </p>
        <p className="mt-2 text-2xl font-bold text-bepay-text">{displayAmount}</p>
        <p className="mt-1 text-sm text-bepay-text-muted">{NETWORK_LABELS[network]}</p>

        <div className="my-6 rounded-bepay-card bg-bepay-muted p-4">
          <QRCodeSVG value={paymentUrl} size={140} level="M" aria-label="Preview QR code" />
        </div>

        <code className="w-full truncate rounded-bepay-input bg-bepay-muted px-3 py-2 text-center text-xs text-bepay-text-muted">
          {paymentUrl}
        </code>

        <div className="mt-4 flex w-full items-center justify-between gap-2">
          <StatusBadge status="active" />
          {expiresAt && (
            <span className="text-xs text-bepay-text-muted">
              Expires {formatDateTime(expiresAt)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

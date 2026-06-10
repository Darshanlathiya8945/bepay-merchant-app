import type { PaymentLinkStatus, TransactionStatus } from '@/types'
import { cn } from '@/utils/cn'

type Status = TransactionStatus | PaymentLinkStatus

const STATUS_CONFIG: Record<Status, { label: string; className: string }> = {
  pending: {
    label: 'Pending',
    className: 'bg-[#fff8e6] text-[#8a6d00] ring-[#ffcd38]/40',
  },
  confirmed: {
    label: 'Confirmed',
    className: 'bg-[#e8f5ec] text-bepay-success ring-bepay-success/30',
  },
  failed: {
    label: 'Failed',
    className: 'bg-[#fff0f0] text-[#c53030] ring-bepay-error/40',
  },
  expired: {
    label: 'Expired',
    className: 'bg-bepay-subtle text-bepay-text-muted ring-bepay-border/50',
  },
  active: {
    label: 'Active',
    className: 'bg-[#e8f5ec] text-bepay-success-dark ring-bepay-success/30',
  },
  paid: {
    label: 'Paid',
    className: 'bg-[#e8f5ec] text-bepay-success ring-bepay-success/30',
  },
}

interface StatusBadgeProps {
  status: Status
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status]

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-bepay-pill px-3 py-1 text-xs font-medium ring-1 ring-inset',
        config.className,
        className,
      )}
      role="status"
      aria-label={`Status: ${config.label}`}
    >
      {config.label}
    </span>
  )
}

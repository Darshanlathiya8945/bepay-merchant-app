import type { ReactNode } from 'react'
import { Inbox } from 'lucide-react'
import { cn } from '@/utils/cn'

interface EmptyStateProps {
  title: string
  description: string
  actionText?: string
  onAction?: () => void
  icon?: ReactNode
  className?: string
}

export function EmptyState({
  title,
  description,
  actionText,
  onAction,
  icon,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-bepay-card border border-dashed',
        'border-bepay-border-subtle bg-bepay-muted px-6 py-12 text-center',
        className,
      )}
      role="status"
    >
      <div className="mb-4 rounded-full bg-bepay-subtle p-4 text-bepay-text-muted" aria-hidden>
        {icon ?? <Inbox className="h-8 w-8" />}
      </div>
      <h3 className="text-lg font-semibold text-bepay-text">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-bepay-text-muted">{description}</p>
      {actionText && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 rounded-bepay-button bg-bepay-text-secondary px-4 py-2 text-sm font-semibold text-bepay-text-inverse hover:bg-bepay-card-dark"
        >
          {actionText}
        </button>
      )}
    </div>
  )
}

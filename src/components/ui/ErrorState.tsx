import { AlertCircle, RefreshCw } from 'lucide-react'
import { cn } from '@/utils/cn'

interface ErrorStateProps {
  title?: string
  description?: string
  onRetry?: () => void
  className?: string
}

export function ErrorState({
  title = 'Something went wrong',
  description = 'We could not load this data. Please try again.',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-bepay-card border border-bepay-error/30',
        'bg-[#fff0f0] px-6 py-12 text-center',
        className,
      )}
      role="alert"
    >
      <div className="mb-4 rounded-full bg-bepay-error/20 p-4 text-[#c53030]" aria-hidden>
        <AlertCircle className="h-8 w-8" />
      </div>
      <h3 className="text-lg font-semibold text-bepay-text">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-bepay-text-muted">{description}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 inline-flex items-center gap-2 rounded-bepay-button bg-bepay-text-secondary px-4 py-2 text-sm font-semibold text-bepay-text-inverse hover:bg-bepay-card-dark"
        >
          <RefreshCw className="h-4 w-4" aria-hidden />
          Try again
        </button>
      )}
    </div>
  )
}

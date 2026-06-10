import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, Home, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { ROUTES } from '@/constants/routes'

interface ErrorFallbackPageProps {
  error?: Error
  onRetry?: () => void
}

export function ErrorFallbackPage({ error, onRetry }: ErrorFallbackPageProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-muted p-6">
      <div
        className="w-full max-w-md rounded-xl border border-border bg-surface p-8 text-center shadow-sm"
        role="alert"
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
          <AlertTriangle className="h-7 w-7" aria-hidden />
        </div>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-xl font-semibold text-text outline-none"
        >
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-text-muted">
          An unexpected error occurred. You can try again or return to the dashboard.
        </p>
        {error && (
          <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 font-mono text-xs text-text-muted">
            {error.message}
          </p>
        )}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          {onRetry && (
            <Button onClick={onRetry}>
              <RefreshCw className="h-4 w-4" aria-hidden />
              Try again
            </Button>
          )}
          <Link
            to={ROUTES.dashboard}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text hover:bg-slate-50"
          >
            <Home className="h-4 w-4" aria-hidden />
            Return Home
          </Link>
        </div>
      </div>
    </div>
  )
}

import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FileQuestion, Home } from 'lucide-react'
import { ROUTES } from '@/constants/routes'

export default function NotFoundPage() {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-muted p-6">
      <div className="w-full max-w-md rounded-xl border border-border bg-surface p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <FileQuestion className="h-7 w-7" aria-hidden />
        </div>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-xl font-semibold text-text outline-none"
        >
          Page Not Found
        </h1>
        <p className="mt-2 text-sm text-text-muted">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to={ROUTES.dashboard}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          <Home className="h-4 w-4" aria-hidden />
          Go To Dashboard
        </Link>
      </div>
    </div>
  )
}

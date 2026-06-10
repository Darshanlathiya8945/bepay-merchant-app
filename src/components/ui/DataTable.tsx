import type { KeyboardEvent, ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface DataTableProps {
  children: ReactNode
  className?: string
  caption?: string
}

export function DataTable({ children, className, caption }: DataTableProps) {
  return (
    <div
      className={cn(
        'overflow-x-auto rounded-bepay-card border border-bepay-border-subtle bg-bepay-panel',
        className,
      )}
    >
      <table className="min-w-full divide-y divide-bepay-border-subtle text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        {children}
      </table>
    </div>
  )
}

export function DataTableHead({ children }: { children: ReactNode }) {
  return (
    <thead className="bg-bepay-muted">
      <tr>{children}</tr>
    </thead>
  )
}

export function DataTableHeaderCell({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <th
      scope="col"
      className={cn(
        'px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-bepay-text-muted',
        className,
      )}
    >
      {children}
    </th>
  )
}

export function DataTableBody({ children }: { children: ReactNode }) {
  return <tbody className="divide-y divide-bepay-border-subtle bg-bepay-panel">{children}</tbody>
}

export function DataTableRow({
  children,
  className,
  onClick,
}: {
  children: ReactNode
  className?: string
  onClick?: () => void
}) {
  const handleKeyDown = (event: KeyboardEvent<HTMLTableRowElement>) => {
    if (!onClick) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onClick()
    }
  }

  return (
    <tr
      className={cn(
        'transition-colors',
        onClick &&
          'cursor-pointer touch-manipulation hover:bg-bepay-muted/60 active:bg-bepay-muted',
        className,
      )}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      tabIndex={onClick ? 0 : undefined}
      role={onClick ? 'button' : undefined}
    >
      {children}
    </tr>
  )
}

export function DataTableCell({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <td className={cn('whitespace-nowrap px-4 py-3.5 text-sm text-bepay-text', className)}>
      {children}
    </td>
  )
}

interface DetailRowProps {
  label: string
  value: ReactNode
}

export function DetailRow({ label, value }: DetailRowProps) {
  return (
    <div className="rounded-bepay-input border border-bepay-border-subtle bg-bepay-panel px-4 py-3">
      <dt className="text-xs font-medium uppercase tracking-wide text-bepay-text-muted">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-medium text-bepay-text">{value}</dd>
    </div>
  )
}

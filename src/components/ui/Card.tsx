import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface CardProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'dark' | 'muted'
}

export function Card({ children, className, variant = 'default' }: CardProps) {
  const variants = {
    default: 'border border-bepay-border-subtle bg-bepay-panel',
    dark: 'border border-bepay-border-dark bg-bepay-card-dark text-bepay-text-inverse',
    muted: 'border border-bepay-border-subtle bg-bepay-muted',
  }

  return (
    <div
      className={cn(
        'rounded-bepay-card p-5 shadow-[var(--bepay-shadow-card)]',
        variants[variant],
        className,
      )}
    >
      {children}
    </div>
  )
}

interface StatCardProps {
  title: string
  value: string | number
  icon?: ReactNode
  className?: string
}

export function StatCard({ title, value, icon, className }: StatCardProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3 rounded-bepay-card border border-bepay-border-subtle',
        'bg-bepay-muted p-5 shadow-[var(--bepay-shadow-card)]',
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-bepay-text-muted">{title}</p>
        {icon && (
          <div
            className="rounded-bepay-button bg-bepay-panel p-2 text-bepay-text-secondary"
            aria-hidden
          >
            {icon}
          </div>
        )}
      </div>
      <p className="text-2xl font-semibold tracking-tight text-bepay-text">{value}</p>
    </div>
  )
}

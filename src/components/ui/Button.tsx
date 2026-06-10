import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md'
  children: ReactNode
}

const variants = {
  primary:
    'bg-bepay-text-secondary text-bepay-text-inverse hover:bg-bepay-card-dark disabled:opacity-50',
  secondary:
    'bg-bepay-muted text-bepay-text border border-bepay-border-subtle hover:bg-bepay-subtle disabled:opacity-50',
  outline:
    'border border-bepay-border-input bg-transparent text-bepay-text hover:bg-bepay-muted disabled:opacity-50',
  ghost:
    'text-bepay-text-muted hover:bg-bepay-muted hover:text-bepay-text disabled:opacity-50',
}

const sizes = {
  sm: 'px-3 py-1.5 text-xs font-medium',
  md: 'px-4 py-2 text-sm font-semibold',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-bepay-button font-sans transition-colors',
        'disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

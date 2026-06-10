import type { TransactionFilters, PaymentLinkFilters } from '@/types'

export const queryKeys = {
  dashboard: {
    all: ['dashboard'] as const,
    summary: (from?: string, to?: string) =>
      [...queryKeys.dashboard.all, 'summary', { from, to }] as const,
  },
  transactions: {
    all: ['transactions'] as const,
    lists: () => [...queryKeys.transactions.all, 'list'] as const,
    list: (filters: TransactionFilters) =>
      [...queryKeys.transactions.lists(), filters] as const,
    details: () => [...queryKeys.transactions.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.transactions.details(), id] as const,
  },
  paymentLinks: {
    all: ['paymentLinks'] as const,
    lists: () => [...queryKeys.paymentLinks.all, 'list'] as const,
    list: (filters: PaymentLinkFilters) =>
      [...queryKeys.paymentLinks.lists(), filters] as const,
    details: () => [...queryKeys.paymentLinks.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.paymentLinks.details(), id] as const,
  },
} as const

import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import { getTransactions } from '@/services/transaction.service'
import type { TransactionFilters } from '@/types'

export function useTransactions(filters: TransactionFilters = {}) {
  return useQuery({
    queryKey: queryKeys.transactions.list(filters),
    queryFn: () => getTransactions(filters),
    placeholderData: (previous) => previous,
  })
}

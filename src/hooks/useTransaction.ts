import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import { getTransactionById } from '@/services/transaction.service'

export function useTransaction(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.transactions.detail(id ?? ''),
    queryFn: () => getTransactionById(id!),
    enabled: Boolean(id),
  })
}

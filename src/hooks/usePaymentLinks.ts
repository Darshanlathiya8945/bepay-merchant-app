import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import { getPaymentLinks } from '@/services/paymentLink.service'
import type { PaymentLinkFilters } from '@/types'

export function usePaymentLinks(filters: PaymentLinkFilters = {}) {
  return useQuery({
    queryKey: queryKeys.paymentLinks.list(filters),
    queryFn: () => getPaymentLinks(filters),
    placeholderData: (previous) => previous,
  })
}

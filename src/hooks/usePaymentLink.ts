import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import { getPaymentLinkById } from '@/services/paymentLink.service'

export function usePaymentLink(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.paymentLinks.detail(id ?? ''),
    queryFn: () => getPaymentLinkById(id!),
    enabled: Boolean(id),
  })
}

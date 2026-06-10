import { useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import { createPaymentLink } from '@/services/paymentLink.service'
import type { CreatePaymentLinkPayload } from '@/types'

export function useCreatePaymentLink() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: CreatePaymentLinkPayload) =>
      createPaymentLink(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all })
      void queryClient.invalidateQueries({ queryKey: queryKeys.transactions.all })
      void queryClient.invalidateQueries({ queryKey: queryKeys.paymentLinks.all })
    },
  })
}

import { z } from 'zod'
import { isPositiveAmount, isValidAmountFormat } from '@/utils/currency'
import { CURRENCIES, CURRENCY_NETWORK_MAP, NETWORKS } from '@/constants/currencies'

export const createPaymentLinkSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, 'Payment title is required')
      .max(120, 'Payment title must be 120 characters or less'),
    amount: z
      .string()
      .trim()
      .min(1, 'Amount is required')
      .refine(isValidAmountFormat, 'Enter a valid numeric amount')
      .refine(isPositiveAmount, 'Amount must be greater than 0'),
    currency: z.enum(CURRENCIES as [typeof CURRENCIES[number], ...typeof CURRENCIES[number][]]),
    network: z.enum(NETWORKS as [typeof NETWORKS[number], ...typeof NETWORKS[number][]]),
    description: z
      .string()
      .max(500, 'Description must be 500 characters or less')
      .optional()
      .or(z.literal('')),
    expiresAt: z
      .string()
      .min(1, 'Expiry date is required')
      .refine((val) => {
        const date = new Date(val)
        if (Number.isNaN(date.getTime())) return false
        const endOfDay = new Date(val)
        endOfDay.setHours(23, 59, 59, 999)
        return endOfDay > new Date()
      }, 'Expiry date must be in the future'),
    externalReference: z
      .string()
      .max(64, 'External reference must be 64 characters or less')
      .optional()
      .or(z.literal('')),
  })
  .superRefine((data, ctx) => {
    const allowedNetworks = CURRENCY_NETWORK_MAP[data.currency]
    if (!allowedNetworks.includes(data.network)) {
      ctx.addIssue({
        code: 'custom',
        message: `Selected network is not supported for ${data.currency}`,
        path: ['network'],
      })
    }
  })

export type CreatePaymentLinkFormValues = z.infer<typeof createPaymentLinkSchema>

export function minExpiryDateInput(): string {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().slice(0, 10)
}

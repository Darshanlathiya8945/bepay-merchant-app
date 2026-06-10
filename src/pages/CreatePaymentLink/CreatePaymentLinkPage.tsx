import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { useCreatePaymentLink } from '@/hooks/useCreatePaymentLink'
import { useToast } from '@/hooks/useToast'
import { Input, Select, Textarea } from '@/components/ui/FormField'
import { Button } from '@/components/ui/Button'
import { FormSkeleton } from '@/components/ui/Skeletons'
import { PaymentLinkSuccess } from './PaymentLinkSuccess'
import { PaymentLinkPreview } from './PaymentLinkPreview'
import {
  createPaymentLinkSchema,
  minExpiryDateInput,
  type CreatePaymentLinkFormValues,
} from './schema'
import { CURRENCIES, CURRENCY_NETWORK_MAP, NETWORK_LABELS } from '@/constants/currencies'
import { ROUTES } from '@/constants/routes'
import { sanitizeAmountInput } from '@/utils/currency'
import type { CryptoCurrency, CryptoNetwork, PaymentLink } from '@/types'

const defaultExpiry = () => {
  const date = new Date()
  date.setDate(date.getDate() + 7)
  return date.toISOString().slice(0, 10)
}

export default function CreatePaymentLinkPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [createdLink, setCreatedLink] = useState<PaymentLink | null>(null)

  const mutation = useCreatePaymentLink()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreatePaymentLinkFormValues>({
    resolver: zodResolver(createPaymentLinkSchema),
    defaultValues: {
      title: '',
      amount: '',
      currency: 'USDC',
      network: 'ethereum',
      description: '',
      expiresAt: defaultExpiry(),
      externalReference: '',
    },
  })

  const watched = watch()
  const selectedCurrency = watched.currency as CryptoCurrency
  const selectedNetwork = watched.network as CryptoNetwork
  const availableNetworks = CURRENCY_NETWORK_MAP[selectedCurrency] ?? []

  useEffect(() => {
    if (availableNetworks.length === 0) return
    if (!availableNetworks.includes(selectedNetwork)) {
      setValue('network', availableNetworks[0]!, { shouldValidate: true })
    }
  }, [availableNetworks, selectedNetwork, setValue])

  const amountField = register('amount')

  const onSubmit = async (values: CreatePaymentLinkFormValues) => {
    const expiresAt = new Date(values.expiresAt)
    expiresAt.setHours(23, 59, 59, 999)

    try {
      const result = await mutation.mutateAsync({
        ...values,
        expiresAt: expiresAt.toISOString(),
        description: values.description || undefined,
        externalReference: values.externalReference || undefined,
      })

      setCreatedLink(result)
      showToast('Payment link created successfully!')
    } catch {
      showToast('Failed to create payment link. Please try again.', 'error')
    }
  }

  const onInvalidSubmit = () => {
    showToast('Please fix the highlighted fields before submitting.', 'error')
  }

  if (mutation.isPending && !createdLink) {
    return <FormSkeleton />
  }

  if (createdLink) {
    return (
      <div className="space-y-6">
        <PaymentLinkSuccess paymentLink={createdLink} />
        <div className="flex justify-center gap-3">
          <Button
            variant="outline"
            onClick={() => navigate(ROUTES.paymentLinkDetail(createdLink.id))}
          >
            View Details
          </Button>
          <Button onClick={() => setCreatedLink(null)}>Create Another</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-bepay-text">Create Payment Tools</h2>
        <p className="mt-1 text-sm text-bepay-text-muted">
          Generate a shareable crypto payment link for your customers.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Form column */}
        <form
          onSubmit={(e) => void handleSubmit(onSubmit, onInvalidSubmit)(e)}
          className="space-y-5"
          noValidate
        >
          <Input
            label="Payment Title"
            required
            {...register('title')}
            error={errors.title?.message}
            placeholder="e.g. Invoice #1042"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Amount"
              required
              type="text"
              inputMode="decimal"
              name={amountField.name}
              ref={amountField.ref}
              onBlur={amountField.onBlur}
              value={watched.amount ?? ''}
              onChange={(event) => {
                const sanitized = sanitizeAmountInput(event.target.value)
                event.target.value = sanitized
                void setValue('amount', sanitized, { shouldValidate: true })
              }}
              error={errors.amount?.message}
              placeholder="0.00"
            />
            <Select
              label="Currency"
              required
              {...register('currency')}
              error={errors.currency?.message}
              options={CURRENCIES.map((c) => ({ value: c, label: c }))}
            />
          </div>

          <Select
            label="Network"
            required
            {...register('network')}
            error={errors.network?.message}
            options={availableNetworks.map((n) => ({
              value: n,
              label: NETWORK_LABELS[n],
            }))}
          />

          <Textarea
            label="Description"
            {...register('description')}
            error={errors.description?.message}
            placeholder="Optional payment description for your customer"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Expiry Date"
              required
              type="date"
              min={minExpiryDateInput()}
              {...register('expiresAt')}
              error={errors.expiresAt?.message}
            />
            <Input
              label="External Reference"
              {...register('externalReference')}
              error={errors.externalReference?.message}
              placeholder="e.g. INV-2026-001"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? 'Creating…' : 'Create Payment Link'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(ROUTES.dashboard)}
            >
              Cancel
            </Button>
          </div>
        </form>

        {/* Live preview column */}
        <PaymentLinkPreview
          title={watched.title}
          amount={watched.amount}
          currency={watched.currency as CryptoCurrency}
          network={watched.network as CreatePaymentLinkFormValues['network']}
          expiresAt={
            watched.expiresAt
              ? new Date(watched.expiresAt).toISOString()
              : undefined
          }
        />
      </div>
    </div>
  )
}

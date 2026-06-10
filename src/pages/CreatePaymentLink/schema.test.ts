import { describe, expect, it } from 'vitest'
import { createPaymentLinkSchema } from '@/pages/CreatePaymentLink/schema'

function futureDateString(daysAhead = 7): string {
  const date = new Date()
  date.setDate(date.getDate() + daysAhead)
  return date.toISOString().slice(0, 10)
}

const validPayload = {
  title: 'Invoice Payment',
  amount: '100.00',
  currency: 'USDC' as const,
  network: 'ethereum' as const,
  expiresAt: futureDateString(),
}

describe('createPaymentLinkSchema', () => {
  it('accepts valid payload', () => {
    const result = createPaymentLinkSchema.safeParse(validPayload)
    expect(result.success).toBe(true)
  })

  it('requires title', () => {
    const result = createPaymentLinkSchema.safeParse({
      ...validPayload,
      title: '',
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe('Payment title is required')
    }
  })

  it('requires amount greater than zero', () => {
    const zeroResult = createPaymentLinkSchema.safeParse({
      ...validPayload,
      amount: '0',
    })
    expect(zeroResult.success).toBe(false)

    const negativeResult = createPaymentLinkSchema.safeParse({
      ...validPayload,
      amount: '-5',
    })
    expect(negativeResult.success).toBe(false)

    if (!zeroResult.success) {
      expect(zeroResult.error.issues.some((i) => i.message.includes('greater than 0'))).toBe(
        true,
      )
    }
  })

  it('requires expiry date in the future', () => {
    const past = new Date()
    past.setDate(past.getDate() - 1)

    const result = createPaymentLinkSchema.safeParse({
      ...validPayload,
      expiresAt: past.toISOString().slice(0, 10),
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.message.includes('future'))).toBe(true)
    }
  })

  it('rejects invalid amount format', () => {
    const result = createPaymentLinkSchema.safeParse({
      ...validPayload,
      amount: 'not-a-number',
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.message.includes('valid numeric'))).toBe(
        true,
      )
    }
  })

  it('rejects unsupported currency and network combination', () => {
    const result = createPaymentLinkSchema.safeParse({
      ...validPayload,
      currency: 'BTC',
      network: 'ethereum',
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(
        result.error.issues.some((i) => i.path.includes('network')),
      ).toBe(true)
    }
  })

  it('trims whitespace from title before validating', () => {
    const result = createPaymentLinkSchema.safeParse({
      ...validPayload,
      title: '   ',
    })

    expect(result.success).toBe(false)
  })
})

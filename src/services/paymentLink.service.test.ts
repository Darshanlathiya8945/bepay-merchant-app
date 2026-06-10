import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getPaymentLinks } from '@/services/paymentLink.service'
import { paymentLinkStore, mockPaymentLinks } from '@/mocks/data'

vi.mock('@/mocks/delay', () => ({
  delay: <T,>(value: T) => Promise.resolve(value),
  delayReject: (message: string) => Promise.reject(new Error(message)),
  API_DELAY_MS: 0,
}))

describe('getPaymentLinks', () => {
  beforeEach(() => {
    paymentLinkStore.length = 0
    paymentLinkStore.push(...structuredClone(mockPaymentLinks))
  })

  it('filters by title search', async () => {
    const result = await getPaymentLinks({ search: 'pottery' })

    expect(result.data.every((link) => link.title.toLowerCase().includes('pottery'))).toBe(
      true,
    )
  })

  it('filters by external reference search', async () => {
    const result = await getPaymentLinks({ search: 'INV-0312' })

    expect(result.data).toHaveLength(1)
    expect(result.data[0]?.externalReference).toBe('INV-0312')
  })

  it('filters by status', async () => {
    const paid = await getPaymentLinks({ status: 'paid' })
    expect(paid.data.every((link) => link.status === 'paid')).toBe(true)

    const active = await getPaymentLinks({ status: 'active' })
    expect(active.data.every((link) => link.status === 'active')).toBe(true)
  })

  it('paginates results', async () => {
    const result = await getPaymentLinks({ page: 1, limit: 2 })

    expect(result.data).toHaveLength(2)
    expect(result.total).toBe(mockPaymentLinks.length)
    expect(result.totalPages).toBe(Math.ceil(mockPaymentLinks.length / 2))
  })
})

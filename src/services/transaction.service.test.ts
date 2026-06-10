import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getTransactions } from '@/services/transaction.service'
import { transactionStore, mockTransactions } from '@/mocks/data'

vi.mock('@/mocks/delay', () => ({
  delay: <T,>(value: T) => Promise.resolve(value),
  delayReject: (message: string) => Promise.reject(new Error(message)),
  API_DELAY_MS: 0,
}))

describe('getTransactions', () => {
  beforeEach(() => {
    transactionStore.length = 0
    transactionStore.push(...structuredClone(mockTransactions))
  })

  it('filters by search query on title', async () => {
    const result = await getTransactions({ search: 'retainer' })

    expect(result.data.every((tx) => tx.title.toLowerCase().includes('retainer'))).toBe(
      true,
    )
    expect(result.total).toBeGreaterThan(0)
  })

  it('filters by search query on reference ID', async () => {
    const result = await getTransactions({ search: 'SHP-90331' })

    expect(result.data).toHaveLength(1)
    expect(result.data[0]?.referenceId).toBe('SHP-90331')
  })

  it('filters by status', async () => {
    const result = await getTransactions({ status: 'pending' })

    expect(result.data.every((tx) => tx.status === 'pending')).toBe(true)
    expect(result.total).toBe(
      mockTransactions.filter((tx) => tx.status === 'pending').length,
    )
  })

  it('paginates results', async () => {
    const page1 = await getTransactions({ page: 1, limit: 3 })
    const page2 = await getTransactions({ page: 2, limit: 3 })

    expect(page1.data).toHaveLength(3)
    expect(page2.data).toHaveLength(3)
    expect(page1.data[0]?.id).not.toBe(page2.data[0]?.id)
    expect(page1.totalPages).toBe(Math.ceil(mockTransactions.length / 3))
  })
})

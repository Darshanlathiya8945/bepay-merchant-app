import { describe, expect, it } from 'vitest'
import {
  calculateTotals,
  formatTokenAmount,
  formatUSD,
} from '@/utils/currency'

describe('formatUSD', () => {
  it('formats numeric strings as USD currency', () => {
    expect(formatUSD('1250')).toBe('$1,250.00')
  })

  it('handles decimal amounts', () => {
    expect(formatUSD('99.5')).toBe('$99.50')
  })
})

describe('formatTokenAmount', () => {
  it('formats amount with currency symbol', () => {
    expect(formatTokenAmount('1.5', 'ETH')).toBe('1.5 ETH')
  })

  it('trims trailing zeros from fractional part', () => {
    expect(formatTokenAmount('0.45000000', 'ETH')).toBe('0.45 ETH')
  })

  it('handles whole numbers without fraction', () => {
    expect(formatTokenAmount('32', 'ETH')).toBe('32 ETH')
  })
})

describe('calculateTotals', () => {
  it('sums confirmed transactions and counts statuses', () => {
    const result = calculateTotals([
      { amount: '100.00', status: 'confirmed' },
      { amount: '50.25', status: 'confirmed' },
      { amount: '10.00', status: 'pending' },
      { amount: '5.00', status: 'failed' },
      { amount: '2.00', status: 'expired' },
    ])

    expect(result.totalReceived).toBe('150.25')
    expect(result.successfulPayments).toBe(2)
    expect(result.pendingPayments).toBe(1)
    expect(result.failedPayments).toBe(2)
  })

  it('returns zero totals for empty input', () => {
    const result = calculateTotals([])

    expect(result.totalReceived).toBe('0.00')
    expect(result.successfulPayments).toBe(0)
    expect(result.pendingPayments).toBe(0)
    expect(result.failedPayments).toBe(0)
  })
})

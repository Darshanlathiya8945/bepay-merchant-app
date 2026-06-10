import Decimal from 'decimal.js'
import type { Transaction } from '@/types'

Decimal.set({ precision: 28, rounding: Decimal.ROUND_HALF_UP })

export function formatTokenAmount(
  amount: string | number,
  currency: string,
  decimals = 8,
): string {
  const value = new Decimal(amount)
  const trimmed = value.toFixed(decimals)
  const [whole, fraction = ''] = trimmed.split('.')
  const trimmedFraction = fraction.replace(/0+$/, '')
  const formatted = trimmedFraction
    ? `${whole}.${trimmedFraction}`
    : whole
  return `${formatted} ${currency}`
}

export function formatUSD(amount: string | number): string {
  const value = new Decimal(amount)
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value.toNumber())
}

export function calculateTotals(
  transactions: Pick<Transaction, 'amount' | 'status'>[],
): {
  totalReceived: string
  successfulPayments: number
  pendingPayments: number
  failedPayments: number
} {
  let totalReceived = new Decimal(0)
  let successfulPayments = 0
  let pendingPayments = 0
  let failedPayments = 0

  for (const tx of transactions) {
    switch (tx.status) {
      case 'confirmed':
        totalReceived = totalReceived.plus(new Decimal(tx.amount))
        successfulPayments += 1
        break
      case 'pending':
        pendingPayments += 1
        break
      case 'failed':
      case 'expired':
        failedPayments += 1
        break
    }
  }

  return {
    totalReceived: totalReceived.toFixed(2),
    successfulPayments,
    pendingPayments,
    failedPayments,
  }
}

export function parseAmount(value: string): Decimal {
  return new Decimal(value.replace(/,/g, ''))
}

export function isPositiveAmount(value: string): boolean {
  try {
    return parseAmount(value.trim()).greaterThan(0)
  } catch {
    return false
  }
}

export function sanitizeAmountInput(value: string): string {
  const cleaned = value.replace(/[^\d.]/g, '')
  const dotIndex = cleaned.indexOf('.')
  if (dotIndex === -1) return cleaned

  const whole = cleaned.slice(0, dotIndex)
  const fraction = cleaned.slice(dotIndex + 1).replace(/\./g, '')
  return `${whole}.${fraction}`
}

export function isValidAmountFormat(value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed) return false

  try {
    const amount = parseAmount(trimmed)
    return amount.isFinite() && !amount.isNaN()
  } catch {
    return false
  }
}

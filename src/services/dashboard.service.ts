import { delay } from '@/mocks/delay'
import { transactionStore } from '@/mocks/data'
import { calculateTotals } from '@/utils/currency'
import type { DashboardSummary } from '@/types'
import { parseISO, isWithinInterval, isValid } from 'date-fns'

export interface DashboardDateRange {
  from?: string
  to?: string
}

function filterByDateRange(
  createdAt: string,
  range?: DashboardDateRange,
): boolean {
  if (!range?.from && !range?.to) return true
  const date = parseISO(createdAt)
  if (!isValid(date)) return false

  const from = range.from ? parseISO(range.from) : new Date(0)
  const to = range.to ? parseISO(range.to) : new Date()

  return isWithinInterval(date, { start: from, end: to })
}

export async function getDashboardSummary(
  range?: DashboardDateRange,
): Promise<DashboardSummary> {
  const filtered = transactionStore.filter((tx) =>
    filterByDateRange(tx.createdAt, range),
  )

  const totals = calculateTotals(filtered)
  const recentTransactions = [...filtered]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 5)

  return delay({
    ...totals,
    recentTransactions,
  })
}

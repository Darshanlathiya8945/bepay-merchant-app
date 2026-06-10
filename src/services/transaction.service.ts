import { delay, delayReject } from '@/mocks/delay'
import { transactionStore } from '@/mocks/data'
import type {
  PaginatedResponse,
  Transaction,
  TransactionFilters,
} from '@/types'

export async function getTransactions(
  filters: TransactionFilters = {},
): Promise<PaginatedResponse<Transaction>> {
  const { page = 1, limit = 10, search = '', status = 'all' } = filters

  let results = [...transactionStore]

  if (status !== 'all') {
    results = results.filter((tx) => tx.status === status)
  }

  if (search.trim()) {
    const query = search.toLowerCase()
    results = results.filter(
      (tx) =>
        tx.id.toLowerCase().includes(query) ||
        tx.title.toLowerCase().includes(query) ||
        tx.referenceId.toLowerCase().includes(query),
    )
  }

  results.sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )

  const total = results.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const start = (page - 1) * limit
  const data = results.slice(start, start + limit)

  return delay({
    data,
    total,
    page,
    limit,
    totalPages,
  })
}

export async function getTransactionById(id: string): Promise<Transaction> {
  const transaction = transactionStore.find((tx) => tx.id === id)

  if (!transaction) {
    return delayReject(`Transaction not found: ${id}`)
  }

  return delay(transaction)
}

import { delay, delayReject } from '@/mocks/delay'
import {
  generateId,
  paymentLinkStore,
  transactionStore,
} from '@/mocks/data'
import type {
  CreatePaymentLinkPayload,
  PaginatedResponse,
  PaymentLink,
  PaymentLinkFilters,
  PaymentLinkStatus,
} from '@/types'

function resolvePaymentLinkStatus(link: PaymentLink): PaymentLink {
  if (link.status === 'active' && new Date(link.expiresAt) < new Date()) {
    return { ...link, status: 'expired' }
  }
  return link
}

function getEffectiveStatus(link: PaymentLink): PaymentLinkStatus {
  return resolvePaymentLinkStatus(link).status
}

export async function getPaymentLinks(
  filters: PaymentLinkFilters = {},
): Promise<PaginatedResponse<PaymentLink>> {
  const { page = 1, limit = 10, search = '', status = 'all' } = filters

  let results = paymentLinkStore.map(resolvePaymentLinkStatus)

  if (status !== 'all') {
    results = results.filter((link) => getEffectiveStatus(link) === status)
  }

  if (search.trim()) {
    const query = search.toLowerCase()
    results = results.filter(
      (link) =>
        link.title.toLowerCase().includes(query) ||
        (link.externalReference?.toLowerCase().includes(query) ?? false),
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

export async function getPaymentLinkById(id: string): Promise<PaymentLink> {
  const link = paymentLinkStore.find((pl) => pl.id === id)

  if (!link) {
    return delayReject(`Payment link not found: ${id}`)
  }

  return delay(resolvePaymentLinkStatus(link))
}

export async function createPaymentLink(
  payload: CreatePaymentLinkPayload,
): Promise<PaymentLink> {
  const id = generateId('pl')
  const paymentUrl = `https://pay.bepay.io/${id}`

  const link: PaymentLink = {
    id,
    title: payload.title,
    amount: payload.amount,
    currency: payload.currency,
    network: payload.network,
    description: payload.description ?? null,
    status: 'active',
    paymentUrl,
    externalReference: payload.externalReference ?? null,
    createdAt: new Date().toISOString(),
    expiresAt: payload.expiresAt,
    transactionId: null,
  }

  paymentLinkStore.unshift(link)

  const pendingTransaction = {
    id: generateId('txn'),
    title: payload.title,
    amount: payload.amount,
    currency: payload.currency,
    network: payload.network,
    status: 'pending' as const,
    createdAt: new Date().toISOString(),
    paidAt: null,
    referenceId: `REF-${id.slice(-8).toUpperCase()}`,
    paymentLinkId: id,
  }

  transactionStore.unshift(pendingTransaction)

  return delay(link)
}

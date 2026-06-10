export type TransactionStatus = 'pending' | 'confirmed' | 'failed' | 'expired'

export type PaymentLinkStatus = 'active' | 'paid' | 'expired'

export type CryptoNetwork = 'ethereum' | 'polygon' | 'base' | 'bitcoin' | 'solana' | 'tron'

export type CryptoCurrency = 'ETH' | 'USDC' | 'USDT' | 'BTC' | 'SOL' | 'TRX'

export interface Transaction {
  id: string
  title: string
  amount: string
  currency: CryptoCurrency
  network: CryptoNetwork
  status: TransactionStatus
  createdAt: string
  paidAt: string | null
  referenceId: string
  paymentLinkId: string | null
}

export interface PaymentLink {
  id: string
  title: string
  amount: string
  currency: CryptoCurrency
  network: CryptoNetwork
  description: string | null
  status: PaymentLinkStatus
  paymentUrl: string
  externalReference: string | null
  createdAt: string
  expiresAt: string
  transactionId: string | null
}

export interface DashboardSummary {
  totalReceived: string
  successfulPayments: number
  pendingPayments: number
  failedPayments: number
  recentTransactions: Transaction[]
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface TransactionFilters {
  page?: number
  limit?: number
  search?: string
  status?: TransactionStatus | 'all'
}

export interface PaymentLinkFilters {
  page?: number
  limit?: number
  search?: string
  status?: PaymentLinkStatus | 'all'
}

export interface CreatePaymentLinkPayload {
  title: string
  amount: string
  currency: CryptoCurrency
  network: CryptoNetwork
  description?: string
  expiresAt: string
  externalReference?: string
}

export interface ApiError {
  message: string
  code?: string
}

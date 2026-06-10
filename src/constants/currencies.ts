import type { CryptoCurrency, CryptoNetwork } from '@/types'

export const CURRENCIES: CryptoCurrency[] = ['ETH', 'USDC', 'USDT', 'BTC', 'SOL', 'TRX']

export const NETWORKS: CryptoNetwork[] = [
  'ethereum',
  'polygon',
  'base',
  'bitcoin',
  'solana',
  'tron',
]

export const CURRENCY_NETWORK_MAP: Record<CryptoCurrency, CryptoNetwork[]> = {
  ETH: ['ethereum', 'polygon', 'base'],
  USDC: ['ethereum', 'polygon', 'base', 'solana'],
  USDT: ['ethereum', 'polygon', 'base', 'tron'],
  BTC: ['bitcoin'],
  SOL: ['solana'],
  TRX: ['tron'],
}

export const NETWORK_LABELS: Record<CryptoNetwork, string> = {
  ethereum: 'Ethereum',
  polygon: 'Polygon',
  base: 'Base',
  bitcoin: 'Bitcoin',
  solana: 'Solana',
  tron: 'Tron',
}

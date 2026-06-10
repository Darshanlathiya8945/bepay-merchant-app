import { format, parseISO, isValid } from 'date-fns'

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—'
  const date = parseISO(iso)
  if (!isValid(date)) return '—'
  return format(date, 'MMM d, yyyy')
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return '—'
  const date = parseISO(iso)
  if (!isValid(date)) return '—'
  return format(date, 'MMM d, yyyy · h:mm a')
}

export function formatDateForInput(iso: string): string {
  const date = parseISO(iso)
  if (!isValid(date)) return ''
  return format(date, 'yyyy-MM-dd')
}

import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import {
  getDashboardSummary,
  type DashboardDateRange,
} from '@/services/dashboard.service'

export function useDashboard(range?: DashboardDateRange) {
  return useQuery({
    queryKey: queryKeys.dashboard.summary(range?.from, range?.to),
    queryFn: () => getDashboardSummary(range),
  })
}

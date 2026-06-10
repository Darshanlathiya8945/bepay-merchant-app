import type { QueryObserverResult } from '@tanstack/react-query'
import type { ToastType } from '@/hooks/useToast'

type ShowToast = (message: string, type?: ToastType) => void

export function refetchWithToast<T>(
  refetch: () => Promise<QueryObserverResult<T>>,
  showToast: ShowToast,
  successMessage = 'Data loaded successfully',
): void {
  void refetch().then((result) => {
    if (result.isSuccess) {
      showToast(successMessage)
      return
    }

    if (result.isError) {
      showToast('Could not load data. Please try again.', 'error')
    }
  })
}

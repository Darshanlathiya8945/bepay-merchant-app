import { useCallback, type ReactNode } from 'react'
import { ToastContainer, toast, type ToastOptions } from 'react-toastify'

export type ToastType = 'success' | 'error' | 'info'

const toastOptions: ToastOptions = {
  position: 'bottom-right',
  autoClose: 3500,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
}

export function ToastProvider({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ToastContainer
        position="bottom-right"
        autoClose={3500}
        newestOnTop
        limit={3}
        theme="colored"
        className="bepay-toast-container"
        toastClassName="bepay-toast"
        progressClassName="bepay-toast-progress"
      />
    </>
  )
}

export function useToast() {
  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    switch (type) {
      case 'error':
        toast.error(message, toastOptions)
        break
      case 'info':
        toast.info(message, toastOptions)
        break
      default:
        toast.success(message, toastOptions)
    }
  }, [])

  return { showToast }
}

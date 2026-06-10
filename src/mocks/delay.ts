const API_DELAY_MS = 800

export function delay<T>(value: T, ms = API_DELAY_MS): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms)
  })
}

export function delayReject(message: string, ms = API_DELAY_MS): Promise<never> {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error(message)), ms)
  })
}

export { API_DELAY_MS }

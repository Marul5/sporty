export function useDebounce(callback: Function, delay: number = 500, timeoutID: number) {
  clearTimeout(timeoutID)
  const tempTimeoutId = setTimeout(callback, delay)

  return tempTimeoutId
}

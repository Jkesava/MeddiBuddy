export function debounce<T extends (...args: any[]) => void>(fn: T, wait = 300) {
  let t: any
  return function (...args: any[]) {
    clearTimeout(t)
    t = setTimeout(() => fn(...args), wait)
  }
}


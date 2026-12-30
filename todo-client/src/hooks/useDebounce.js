import { useEffect, useState } from 'react'

export default function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)

    // user typed again before the delay finished -> restart the timer
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

import { useState, useEffect } from 'react'

/**
 * Custom hook để quản lý localStorage
 * @param key - Key trong localStorage
 * @param initialValue - Giá trị mặc định
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  // State để lưu giá trị
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(error)
      return initialValue
    }
  })

  // Function để cập nhật value
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.error(error)
    }
  }

  return [storedValue, setValue] as const
}

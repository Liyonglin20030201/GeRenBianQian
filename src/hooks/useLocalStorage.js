import { useState, useEffect } from 'react'

// 生成唯一ID - 将废弃的substr替换为slice
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

// 自定义Hook: useLocalStorage
// 包含try-catch错误处理，出错时回退到默认值
function useLocalStorage(key, initialValue) {
  // 初始化状态时从localStorage读取
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(`读取 localStorage 中的 "${key}" 时出错:`, error)
      return initialValue
    }
  })

  // 当storedValue变化时保存到localStorage
  useEffect(() => {
    try {
      const valueToStore = storedValue
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.error(`写入 localStorage 中的 "${key}" 时出错:`, error)
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}

export default useLocalStorage

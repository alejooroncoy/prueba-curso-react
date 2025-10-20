import { useState } from "react"

export const useApi = <T>(url?: string | null) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<T | null>(null)

  const fetchData = async () => {
    
    if (!url) return
    setLoading(true)
  
    const response = await fetch(url)
    if (!response.ok) {
      setError(response.statusText)
      setLoading(false)
      return
    }
    const data = await response.json()
    setData(data)
    setLoading(false)
  }

  return {
    fetchData,
    loading,
    error,
    data
  }
}
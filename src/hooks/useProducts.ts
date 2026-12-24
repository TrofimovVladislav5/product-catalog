import { useState, useEffect } from 'react'
import type { Product } from '../types/product'

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}products.json`)

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`)
        }

        const data: Product[] = await response.json()
        setProducts(data)
      } catch (error) {
        console.error('Error products loading:', error)
      } finally {
        setIsLoading(false)
      }
    }
    loadProducts()
  }, [])

  return {
    products,
    isLoading,
  }
}

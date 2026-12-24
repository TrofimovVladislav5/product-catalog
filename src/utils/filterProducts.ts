import type { Product } from '../types'

export const filterProducts = (products: Product[], query: string): Product[] => {
  const text = query.trim().toLowerCase()

  if (!text) return products

  return products.filter((product) => product.title.toLowerCase().includes(text))
}

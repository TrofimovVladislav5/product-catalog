import type { Product } from '../types'

const isProduct = (value: unknown): value is Product => {
  if (!value || typeof value !== 'object') return false

  const item = value as Record<string, unknown>

  return (
    typeof item.id === 'number' &&
    Number.isSafeInteger(item.id) &&
    typeof item.title === 'string' &&
    item.title.trim().length > 0 &&
    typeof item.price === 'number' &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.category === 'string' &&
    typeof item.image === 'string' &&
    typeof item.description === 'string'
  )
}

export const fetchProducts = async (signal: AbortSignal): Promise<Product[]> => {
  const response = await fetch(`${import.meta.env.BASE_URL}products.json`, {
    signal,
  })

  if (!response.ok) {
    throw new Error(`Ошибка загрузки каталога: HTTP ${response.status}`)
  }

  const data: unknown = await response.json()

  if (!Array.isArray(data) || data.length === 0 || !data.every(isProduct)) {
    throw new Error('Некорректный формат products.json')
  }

  if (new Set(data.map((product) => product.id)).size !== data.length) {
    throw new Error('В каталоге повторяются идентификаторы товаров')
  }

  return data
}

import { describe, it, expect } from 'vitest'
import { filterProducts } from './filterProducts'
import type { Product } from '../types'

const products: Product[] = [
  {
    id: 1,
    title: 'Смарт-часы X100',
    price: 7490,
    category: 'Гаджеты',
    image: 'https://picsum.photos/id/1/600/600',
    description: 'Водонепроницаемые, GPS, 7-дневный аккумулятор',
  },
  {
    id: 2,
    title: 'Беспроводные наушники AirBeat',
    price: 4990,
    category: 'Аудио',
    image: 'https://picsum.photos/id/2/600/600',
    description: 'Активное шумоподавление, 30 часов работы, чехол в комплекте',
  },
  {
    id: 3,
    title: 'Кофемашина Compacto',
    price: 24990,
    category: 'Кухня',
    image: 'https://picsum.photos/id/3/600/600',
    description: 'Рожковая, 15 бар, капучинатор, съёмный бак 1.5 л',
  },
]

describe('filterProducts', () => {
  it('filters products by full title', () => {
    expect(filterProducts(products, 'Беспроводные наушники AirBeat')).toEqual([products[1]])
  })

  it('filters products by partial title', () => {
    expect(filterProducts(products, 'ма')).toEqual([products[0], products[2]])
  })

  it('ignores case', () => {
    expect(filterProducts(products, 'МА')).toEqual([products[0], products[2]])
  })

  it('ignores leading and trailing spaces', () => {
    expect(filterProducts(products, '  ма  ')).toEqual([products[0], products[2]])
  })

  it('returns all products for an empty query', () => {
    expect(filterProducts(products, '')).toEqual(products)
  })

  it('returns all products for a whitespace-only query', () => {
    expect(filterProducts(products, '   ')).toEqual(products)
  })

  it('returns an empty array when no products match', () => {
    expect(filterProducts(products, 'ноутбук')).toEqual([])
  })

  it('searches only by product title', () => {
    expect(filterProducts(products, 'GPS')).toEqual([])
    expect(filterProducts(products, 'Гаджеты')).toEqual([])
  })

  it('returns an empty array for an empty catalog', () => {
    expect(filterProducts([], 'часы')).toEqual([])
  })
})

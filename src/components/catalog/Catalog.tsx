import { useCallback, useState } from 'react'
import type { RefObject } from 'react'
import { Toast } from '../ui/Toast'
import { CatalogStatus } from './CatalogStatus'
import { ProductGrid } from './ProductGrid'
import { ProductModal } from './ProductModal'
import { filterProducts } from '../../utils/filterProducts'
import { formatPrice, formatProductCount } from '../../utils/format'
import type { Product } from '../../types'
import type { CatalogState } from '../../hooks/useProducts'
import styles from './Catalog.module.css'

interface CatalogProps {
  state: CatalogState
  query: string
  searchInputRef: RefObject<HTMLInputElement | null>
  onRetry: () => void
}

interface Purchase {
  id: number
  product: Product
}

export function Catalog({ state, query, searchInputRef, onRetry }: CatalogProps) {
  const [selected, setSelected] = useState<Product | null>(null)
  const [purchase, setPurchase] = useState<Purchase | null>(null)
  const clearPurchase = useCallback(() => setPurchase(null), [])

  function handleModalClose() {
    setSelected(null)

    const active = document.activeElement
    if (active === document.body || active?.closest('dialog:not([open])')) {
      searchInputRef.current?.focus()
    }
  }

  function handleBuy(product: Product) {
    setPurchase((previous) => ({ id: (previous?.id ?? 0) + 1, product }))
  }

  const products = state.status === 'success' ? filterProducts(state.products, query) : []

  function renderResults() {
    if (state.status === 'error') return <CatalogStatus status='error' onRetry={onRetry} />
    if (state.status === 'loading') return <ProductGrid loading />
    if (products.length === 0) return <CatalogStatus status='no-results' />

    return <ProductGrid products={products} onSelect={setSelected} />
  }

  return (
    <section className={`card-surface ${styles.catalog}`} aria-labelledby='catalog-title'>
      <div className={styles.heading}>
        <h1 id='catalog-title' className={styles.title}>
          Каталог товаров
        </h1>
        <span className={styles.counter} role='status'>
          {state.status === 'loading' && 'Загрузка…'}
          {state.status === 'success' && formatProductCount(products.length)}
        </span>
      </div>
      {renderResults()}

      {selected && <ProductModal product={selected} onClose={handleModalClose} onBuy={handleBuy} />}

      {purchase && (
        <Toast key={purchase.id} title='Товар успешно куплен' onClose={clearPurchase}>
          <span>{purchase.product.title}</span>
          <strong>{formatPrice(purchase.product.price)}</strong>
        </Toast>
      )}
    </section>
  )
}

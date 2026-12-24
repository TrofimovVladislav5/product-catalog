import styles from './App.module.css'
import { Card } from './components/Card'
import { SearchInput } from './components/SearchInput'
import { ProductGrid } from './components/ProductGrid'
import { ProductModal } from './components/ProductModal'
import Logo from './assets/polka-icon.svg?react'
import type { Product } from './types/product'
import { useState } from 'react'
import { useProducts } from './hooks/useProducts'

function App() {
  const { products, isLoading } = useProducts()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const filteredProducts = products.filter((product) => {
    return product.title.toLowerCase().includes(searchQuery.toLowerCase())
  })

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerContainer}>
          <div className={styles.logo}>
            <Logo aria-hidden='true' />
            <span className={styles.logoTitle}>Полка</span>
          </div>

          <SearchInput
            className={styles.search}
            placeholder='Поиск по названию'
            onSearch={setSearchQuery}
          />
        </div>
      </header>

      <main className={styles.main}>
        <Card as='section' className={styles.sectionCatalog} aria-labelledby='catalog-title'>
          <div className={styles.sectionHeading}>
            <h1 id='catalog-title' className={styles.sectionTitle}>
              Каталог товаров
            </h1>

            {!isLoading && (
              <span className={styles.sectionCounter}>{filteredProducts.length} товаров</span>
            )}
          </div>

          <ProductGrid
            products={filteredProducts}
            className={styles.sectionGrid}
            isLoading={isLoading}
            onProductClick={setSelectedProduct}
          />
        </Card>
      </main>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onBuy={(product) => console.log(product)}
        />
      )}
    </>
  )
}

export default App

import type { Product } from '../../types/product'
import { Skeleton } from '../Skeleton'
import { Image } from '../Image'
import styles from './ProductGrid.module.css'

interface ProductGridProps {
  products: Product[]
  className?: string
  isLoading?: boolean
  onProductClick: (product: Product) => void
}

const SKELETON_COUNT = 12

const ProductGrid = ({
  products,
  className = '',
  isLoading = false,
  onProductClick,
}: ProductGridProps) => {
  return (
    <ul className={`${styles.grid} ${className}`} aria-busy={isLoading}>
      {isLoading
        ? Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <li key={`skeleton-${index}`} className={styles.skeletonCard}>
              <Skeleton className={styles.skeletonImage} />
              <Skeleton className={styles.skeletonTitle} />
              <Skeleton className={styles.skeletonPrice} />
            </li>
          ))
        : products.map((product) => (
            <li key={product.id}>
              <button
                type='button'
                className={styles.productCard}
                aria-haspopup='dialog'
                onClick={() => onProductClick(product)}
              >
                <Image
                  key={product.image}
                  src={product.image}
                  alt={product.title}
                  className={styles.imageWrapper}
                  loading='lazy'
                />

                <span className={styles.title}>{product.title}</span>

                <span className={styles.price}>{product.price.toLocaleString('ru-RU')} ₽</span>
              </button>
            </li>
          ))}
    </ul>
  )
}

export { ProductGrid }

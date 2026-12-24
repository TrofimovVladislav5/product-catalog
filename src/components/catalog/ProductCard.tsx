import { Image } from '../ui/Image'
import { Skeleton } from '../ui/Skeleton'
import { formatPrice } from '../../utils/format'
import type { Product } from '../../types'
import styles from './ProductCard.module.css'

interface ProductCardProps {
  product: Product
  onSelect: (product: Product) => void
}

export const ProductCard = ({ product, onSelect }: ProductCardProps) => {
  const price = formatPrice(product.price)

  return (
    <button
      type='button'
      className={styles.card}
      aria-haspopup='dialog'
      aria-label={`${product.title}, ${price}`}
      onClick={(event) => {
        event.currentTarget.focus({ preventScroll: true })
        onSelect(product)
      }}
    >
      <Image key={product.image} src={product.image} alt={product.title} loading='lazy' />

      <span className={styles.title}>{product.title}</span>
      <span className={styles.price}>{price}</span>
    </button>
  )
}

export const ProductCardSkeleton = () => {
  return (
    <div className={styles.skeletonCard}>
      <Skeleton className={styles.skeletonImage} />
      <Skeleton className={styles.skeletonTitle} />
      <Skeleton className={styles.skeletonPrice} />
    </div>
  )
}

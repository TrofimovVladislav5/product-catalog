import { ProductCard, ProductCardSkeleton } from './ProductCard'
import type { Product } from '../../types'
import styles from './ProductGrid.module.css'

type ProductGridProps =
  | { loading: true }
  | {
      loading?: false
      products: Product[]
      onSelect: (product: Product) => void
    }

const SKELETON_COUNT = 12

export const ProductGrid = (props: ProductGridProps) => {
  return (
    <ul className={styles.grid} aria-busy={props.loading ?? false}>
      {props.loading
        ? Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <li key={index} aria-hidden='true'>
              <ProductCardSkeleton />
            </li>
          ))
        : props.products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} onSelect={props.onSelect} />
            </li>
          ))}
    </ul>
  )
}

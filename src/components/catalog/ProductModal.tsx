import { formatPrice } from '../../utils/format'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { Image } from '../ui/Image'
import type { Product } from '../../types'
import styles from './ProductModal.module.css'

interface ProductModalProps {
  product: Product
  onClose: () => void
  onBuy: (product: Product) => void
}

export const ProductModal = ({ product, onClose, onBuy }: ProductModalProps) => {
  return (
    <Modal
      className={styles.productModal}
      labelledBy='product-title'
      describedBy='product-description'
      onClose={onClose}
    >
      <div className={styles.content}>
        <Image key={product.image} src={product.image} alt={product.title} />

        <div className={styles.productContainer}>
          <h2 id='product-title' className={styles.title}>
            {product.title}
          </h2>

          <p id='product-description' className={styles.description}>
            {product.description}
          </p>

          <span className={styles.price}>{formatPrice(product.price)}</span>

          <form method='dialog' onSubmit={() => onBuy(product)}>
            <Button type='submit'>Купить</Button>
          </form>
        </div>
      </div>
    </Modal>
  )
}

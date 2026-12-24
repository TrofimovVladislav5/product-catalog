import { Modal } from '../Modal'
import { Button } from '../Button'
import { Image } from '../Image'
import type { Product } from '../../types/product'
import styles from './ProductModal.module.css'

interface ProductModalProps {
  product: Product
  onClose: () => void
  onBuy: (product: Product) => void
}

export const ProductModal = ({ product, onClose, onBuy }: ProductModalProps) => {
  const handleBuy = () => {
    onBuy(product)
    onClose()
  }

  return (
    <Modal className={styles.productModal} labelledBy='product-title' onClose={onClose}>
      <div className={styles.content}>
        <Image key={product.image} src={product.image} alt={product.title} />

        <div className={styles.productContainer}>
          <h2 id='product-title' className={styles.title}>
            {product.title}
          </h2>

          <p className={styles.description}>{product.description}</p>

          <span className={styles.price}>{product.price.toLocaleString('ru-RU')} ₽</span>

          <Button type='button' onClick={handleBuy}>
            Купить
          </Button>
        </div>
      </div>
    </Modal>
  )
}

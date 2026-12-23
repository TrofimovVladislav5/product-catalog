import type { Product } from "../../types/product"
import styles from "./ProductGrid.module.css"

interface ProductGridProps {
    products: Product[];
    className?: string;
    onProductClick: (product: Product) => void;
}

const ProductGrid = ({
    products,
    className = "",
    onProductClick
}: ProductGridProps) => {
    return (
        <ul className={`${styles.grid} ${className}`}>
            {products.map((product) => (
                <li key={product.id}>
                    <button
                        type="button"
                        className={styles.productCard}
                        aria-haspopup="dialog"
                        onClick={() => onProductClick(product)}
                    >
                        <span className={styles.imageWrapper}>
                            <img
                                src={product.image}
                                alt={product.title}
                                className={styles.image}
                                loading="lazy"
                            />
                        </span>

                        <span className={styles.title}>
                            {product.title}
                        </span>

                        <span className={styles.price}>
                            {product.price.toLocaleString("ru-RU")} ₽
                        </span>
                    </button>
                </li>
            ))}
        </ul>
    )
}

export { ProductGrid }
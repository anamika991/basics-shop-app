import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { formatPrice } from '../../utils/cart';
import { getStockForProduct, getStockStatus } from '../../utils/stock';
import { StockBadge } from './StockBadge';
import styles from './ProductCard.module.scss';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const stock = getStockForProduct(product.id);
  const status = getStockStatus(stock);
  const isSoldOut = status === 'sold-out';

  return (
    <article className={`${styles.card} ${isSoldOut ? styles.soldOutOverlay : ''}`}>
      <Link to={`/product/${product.id}`} aria-disabled={isSoldOut}>
        <div className={styles.imageWrap}>
          <img
            src={product.image}
            alt={product.title}
            className={styles.image}
            loading="lazy"
          />
        </div>
      </Link>

      <div className={styles.body}>
        <span className={styles.category}>{product.category}</span>
        <Link to={`/product/${product.id}`}>
          <h3 className={styles.title}>{product.title}</h3>
        </Link>
        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <StockBadge status={status} stock={stock} />
        </div>
      </div>
    </article>
  );
}

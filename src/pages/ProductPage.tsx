import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { StockBadge } from '../components/products/StockBadge';
import { Button } from '../components/ui/Button';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { useCart } from '../context/CartContext';
import { fetchProduct } from '../services/api';
import { COLORS, SIZES, type Color, type Product, type Size } from '../types';
import { formatPrice } from '../utils/cart';
import { getStockForProduct, getStockStatus } from '../utils/stock';
import { resolveVariant } from '../utils/variants';
import styles from './ProductPage.module.scss';

export function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { addItem } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const productId = Number(id);
  const { color, size } = resolveVariant(
    searchParams.get('color'),
    searchParams.get('size')
  );

  const loadProduct = () => {
    if (Number.isNaN(productId)) {
      setError("That product link isn't valid.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    fetchProduct(productId)
      .then(setProduct)
      .catch((err: Error) =>
        setError(err.message || "We couldn't find that product.")
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const updateVariant = (nextColor: Color, nextSize: Size) => {
    setSearchParams({ color: nextColor, size: nextSize });
  };

  const handleAddToCart = () => {
    if (!product) return;

    addItem({
      productId: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      color,
      size,
    });
  };

  if (loading) {
    return (
      <div className={styles.centered}>
        <LoadingSpinner message="Fetching product…" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className={styles.centered}>
        <ErrorMessage
          title="Product not found"
          message={error ?? 'It may have been removed, or the link is wrong.'}
          onRetry={loadProduct}
        />
      </div>
    );
  }

  const stock = getStockForProduct(product.id);
  const stockStatus = getStockStatus(stock);
  const isSoldOut = stockStatus === 'sold-out';

  return (
    <>
      <Link to="/" className={styles.backLink}>
        ← Back to shop
      </Link>

      <div className={styles.layout}>
        <div className={styles.imagePanel}>
          <img src={product.image} alt={product.title} className={styles.image} />
        </div>

        <div className={styles.info}>
          <span className={styles.category}>{product.category}</span>
          <h1 className={styles.title}>{product.title}</h1>
          <p className={styles.price}>{formatPrice(product.price)}</p>
          <StockBadge status={stockStatus} stock={stock} />
          <p className={styles.description}>{product.description}</p>

          <div className={styles.optionGroup}>
            <span className={styles.optionLabel}>Colour</span>
            <div className={styles.options} role="group" aria-label="Choose a colour">
              {COLORS.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`${styles.option} ${color === option ? styles.optionActive : ''}`}
                  onClick={() => updateVariant(option, size)}
                  aria-pressed={color === option}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.optionGroup}>
            <span className={styles.optionLabel}>Size</span>
            <div className={styles.options} role="group" aria-label="Choose a size">
              {SIZES.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`${styles.option} ${size === option ? styles.optionActive : ''}`}
                  onClick={() => updateVariant(color, option)}
                  aria-pressed={size === option}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.actions}>
            <Button fullWidth onClick={handleAddToCart} disabled={isSoldOut}>
              {isSoldOut ? 'Sold out' : 'Add to cart'}
            </Button>
            {!isSoldOut && stockStatus === 'low-stock' && (
              <p className={styles.stockNote}>Low stock on this one.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

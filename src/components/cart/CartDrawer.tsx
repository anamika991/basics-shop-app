import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/cart';
import { Button } from '../ui/Button';
import { CartItem } from './CartItem';
import styles from './CartDrawer.module.scss';

export function CartDrawer() {
  const navigate = useNavigate();
  const { items, subtotal, isDrawerOpen, closeDrawer } = useCart();
  const isEmpty = items.length === 0;

  // lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen]);

  if (!isDrawerOpen) return null;

  return (
    <>
      <div className={styles.backdrop} onClick={closeDrawer} aria-hidden="true" />

      <aside
        className={`${styles.drawer} ${styles.open}`}
        role="dialog"
        aria-modal="true"
        aria-label="Cart"
      >
        <div className={styles.header}>
          <h2 className={styles.title}>Cart</h2>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={closeDrawer}
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        <div className={styles.content}>
          {isEmpty ? (
            <div className={styles.empty}>
              <p>Nothing in your cart yet.</p>
              <Button
                variant="secondary"
                onClick={() => {
                  closeDrawer();
                  navigate('/');
                }}
              >
                Go shopping
              </Button>
            </div>
          ) : (
            items.map((item) => <CartItem key={item.lineId} item={item} />)
          )}
        </div>

        {!isEmpty && (
          <div className={styles.footer}>
            <div className={styles.subtotalRow}>
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <Button fullWidth disabled>
              Checkout
            </Button>
            <p className={styles.note}>No payment flow in this build — front-end demo only.</p>
          </div>
        )}
      </aside>
    </>
  );
}

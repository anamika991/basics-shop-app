import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './Header.module.scss';

export function Header() {
  const { itemCount, openDrawer } = useCart();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          Basics Shop
        </Link>

        <button
          type="button"
          className={styles.cartBtn}
          onClick={openDrawer}
          aria-label={itemCount > 0 ? `Cart, ${itemCount} items` : 'Cart'}
        >
          <span className={styles.cartLabel}>Cart</span>
          {itemCount > 0 && <span className={styles.badge}>{itemCount}</span>}
        </button>
      </div>
    </header>
  );
}

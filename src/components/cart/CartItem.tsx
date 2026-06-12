import type { CartItem as CartItemType } from '../../types';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/cart';
import styles from './CartItem.module.scss';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className={styles.item}>
      <img src={item.image} alt="" className={styles.image} />

      <div className={styles.details}>
        <p className={styles.title}>{item.title}</p>
        <p className={styles.variant}>
          {item.color} / {item.size}
        </p>

        <div className={styles.row}>
          <div className={styles.qtyControls}>
            <button
              type="button"
              className={styles.qtyBtn}
              onClick={() => updateQuantity(item.lineId, item.quantity - 1)}
              aria-label="Remove one"
            >
              −
            </button>
            <span className={styles.qty}>{item.quantity}</span>
            <button
              type="button"
              className={styles.qtyBtn}
              onClick={() => updateQuantity(item.lineId, item.quantity + 1)}
              aria-label="Add one"
            >
              +
            </button>
          </div>
          <span className={styles.lineTotal}>
            {formatPrice(item.price * item.quantity)}
          </span>
        </div>

        <button
          type="button"
          className={styles.removeBtn}
          onClick={() => removeItem(item.lineId)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

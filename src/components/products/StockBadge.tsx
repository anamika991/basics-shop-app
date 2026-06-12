import type { StockStatus } from '../../types';
import { stockLabel } from '../../utils/stock';
import styles from './StockBadge.module.scss';

interface StockBadgeProps {
  status: StockStatus;
  stock: number;
}

const statusClass: Record<StockStatus, string> = {
  'in-stock': styles.inStock,
  'low-stock': styles.lowStock,
  'sold-out': styles.soldOut,
};

export function StockBadge({ status, stock }: StockBadgeProps) {
  return (
    <span className={`${styles.badge} ${statusClass[status]}`}>
      {stockLabel(status, stock)}
    </span>
  );
}

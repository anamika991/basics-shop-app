import type { StockStatus } from '../types';

// Fake Store API has no stock field — derive a stable number from product id
export function getStockForProduct(productId: number): number {
  return (productId * 7 + 13) % 21;
}

export function getStockStatus(stock: number): StockStatus {
  if (stock === 0) return 'sold-out';
  if (stock <= 5) return 'low-stock';
  return 'in-stock';
}

export function stockLabel(status: StockStatus, stock: number): string {
  if (status === 'sold-out') return 'Sold out';
  if (status === 'low-stock') return `${stock} left`;
  return 'In stock';
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CartItem {
  lineId: string;
  productId: number;
  title: string;
  price: number;
  image: string;
  color: string;
  size: string;
  quantity: number;
}

export type StockStatus = 'in-stock' | 'low-stock' | 'sold-out';

export const COLORS = ['Black', 'White', 'Navy', 'Grey'] as const;
export const SIZES = ['S', 'M', 'L', 'XL'] as const;

export type Color = (typeof COLORS)[number];
export type Size = (typeof SIZES)[number];

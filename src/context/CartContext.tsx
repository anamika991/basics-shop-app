import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { CartItem } from '../types';
import { makeLineId } from '../utils/cart';

const STORAGE_KEY = 'basics-shop-cart';

interface AddItemPayload {
  productId: number;
  title: string;
  price: number;
  image: string;
  color: string;
  size: string;
  quantity?: number;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isDrawerOpen: boolean;
  addItem: (payload: AddItemPayload) => void;
  removeItem: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>(STORAGE_KEY, []);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const addItem = useCallback(
    (payload: AddItemPayload) => {
      const lineId = makeLineId(payload.productId, payload.color, payload.size);
      const qtyToAdd = payload.quantity ?? 1;

      setItems((prev) => {
        const existing = prev.find((item) => item.lineId === lineId);

        if (existing) {
          return prev.map((item) =>
            item.lineId === lineId
              ? { ...item, quantity: item.quantity + qtyToAdd }
              : item
          );
        }

        return [
          ...prev,
          {
            lineId,
            productId: payload.productId,
            title: payload.title,
            price: payload.price,
            image: payload.image,
            color: payload.color,
            size: payload.size,
            quantity: qtyToAdd,
          },
        ];
      });

      setIsDrawerOpen(true);
    },
    [setItems]
  );

  const removeItem = useCallback(
    (lineId: string) => {
      setItems((prev) => prev.filter((item) => item.lineId !== lineId));
    },
    [setItems]
  );

  const updateQuantity = useCallback(
    (lineId: string, quantity: number) => {
      if (quantity < 1) {
        removeItem(lineId);
        return;
      }

      setItems((prev) =>
        prev.map((item) => (item.lineId === lineId ? { ...item, quantity } : item))
      );
    },
    [removeItem, setItems]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value: CartContextValue = {
    items,
    itemCount,
    subtotal,
    isDrawerOpen,
    addItem,
    removeItem,
    updateQuantity,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}

import { create } from 'zustand';
import type { CartItem } from '../types/cart';
import StorageHelper from '../utilities/StorageHelper';

export const CART_STORAGE_KEY = 'cart';

interface CartState {
  items: CartItem[];
  addItem: (id: number) => void;
}

function addToItems(items: CartItem[], id: number): CartItem[] {
  const existingItem = items.find((item) => item.id === id);

  if (!existingItem) {
    return [...items, { id, quantity: 1 }];
  }

  return items.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
}

export const useCartStore = create<CartState>((set) => ({
  items: StorageHelper.get<CartItem[]>(CART_STORAGE_KEY) ?? [],

  addItem: (id) =>
    set((state) => {
      const items = addToItems(state.items, id);
      StorageHelper.set(CART_STORAGE_KEY, items);
      return { items };
    }),
}));

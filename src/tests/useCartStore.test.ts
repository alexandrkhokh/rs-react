import { beforeEach, describe, expect, it } from 'vitest';
import type { CartItem } from '../types/cart';
import StorageHelper from '../utilities/StorageHelper';
import { CART_STORAGE_KEY, useCartStore } from '../store/useCartStore';

describe('useCartStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [] });
  });

  it('adds a new product with quantity 1', () => {
    useCartStore.getState().addItem(1);

    expect(useCartStore.getState().items).toEqual([{ id: 1, quantity: 1 }]);
  });

  it('increments quantity when the same product is added again', () => {
    const { addItem } = useCartStore.getState();
    addItem(1);
    addItem(1);

    expect(useCartStore.getState().items).toEqual([{ id: 1, quantity: 2 }]);
  });

  it('stores only product ids and quantities', () => {
    useCartStore.getState().addItem(1);

    const storedItems = StorageHelper.get<CartItem[]>(CART_STORAGE_KEY);
    expect(storedItems).toEqual([{ id: 1, quantity: 1 }]);
    expect(Object.keys(storedItems?.[0] ?? {})).toEqual(['id', 'quantity']);
  });
});

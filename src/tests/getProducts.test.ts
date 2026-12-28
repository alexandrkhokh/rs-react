import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Product } from '../types/product';
import { getProducts } from '../api/getProducts';

const PRODUCTS_URL = 'https://fakestoreapi.com/products';

const products: Product[] = [
  {
    id: 1,
    title: 'Test product',
    price: 10.99,
    description: 'Test description',
    category: 'Test category',
    image: 'https://example.com/product.jpg',
  },
];

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('getProducts successful requests', () => {
  it('fetches products from the API and returns parsed JSON', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: vi.fn().mockResolvedValue(products),
    } as unknown as Response);

    await expect(getProducts()).resolves.toEqual(products);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(PRODUCTS_URL, { signal: undefined });
  });

  it('passes the provided abort signal to fetch', async () => {
    const controller = new AbortController();
    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: vi.fn().mockResolvedValue(products),
    } as unknown as Response);

    await getProducts(controller.signal);

    expect(fetchMock).toHaveBeenCalledWith(PRODUCTS_URL, {
      signal: controller.signal,
    });
  });
});

describe('getProducts failed requests', () => {
  it('throws an error with the response status without parsing the body', async () => {
    const json = vi.fn();
    fetchMock.mockResolvedValue({
      ok: false,
      status: 503,
      json,
    } as unknown as Response);

    await expect(getProducts()).rejects.toThrow('Failed to fetch products: 503');
    expect(json).not.toHaveBeenCalled();
  });

  it('propagates fetch errors', async () => {
    const error = new TypeError('Network request failed');
    fetchMock.mockRejectedValue(error);

    await expect(getProducts()).rejects.toBe(error);
  });
});

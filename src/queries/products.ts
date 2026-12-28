import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../api/getProducts';

export const productsQueryKey = ['products'] as const;

export function useProducts() {
  return useQuery({
    queryKey: productsQueryKey,
    queryFn: ({ signal }) => getProducts(signal),
  });
}

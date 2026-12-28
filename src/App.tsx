import { useEffect, useState } from 'react';
import { getProducts } from './api/getProducts';
import { ProductCard } from './components/ProductCard';
import type { Product } from './types/product';

export function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    getProducts(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setProducts(data);
      })
      .catch((reason: unknown) => {
        if (controller.signal.aborted) return;
        setError(reason instanceof Error ? reason.message : 'Неизвестная ошибка');
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, []);

  return (
    <main className="catalog-page">
      <h1>Каталог товаров</h1>
      {isLoading && <p>Загрузка товаров…</p>}
      {error && (
        <p className="catalog-error" role="alert">
          Не удалось загрузить товары: {error}
        </p>
      )}
      {!isLoading && !error && products.length === 0 && <p>Товары не найдены</p>}
      {!isLoading && !error && products.length > 0 && (
        <div className="products__cards-row">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

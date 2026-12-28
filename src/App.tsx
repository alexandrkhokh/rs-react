import { QueryClientProvider } from '@tanstack/react-query';
import { ProductCard } from './components/ProductCard';
import { useProducts } from './queries/products';
import { queryClient } from './queries/queryClient';

function Catalog() {
  const { data: products = [], error, isPending } = useProducts();

  return (
    <main className="container">
      <h1>Mini-shop</h1>
      {isPending && <p>Загрузка товаров…</p>}
      {error && (
        <p className="catalog-error" role="alert">
          Не удалось загрузить товары: {error.message}
        </p>
      )}
      {!isPending && !error && products.length === 0 && <p>Товары не найдены</p>}
      {products.length > 0 && (
        <div className="products__cards-row">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Catalog />
    </QueryClientProvider>
  );
}

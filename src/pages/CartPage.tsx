import { useProducts } from '../queries/products';
import { useCartStore } from '../store/useCartStore';
import { formatPrice } from '../utilities/formatPrice';

export function CartPage() {
  const items = useCartStore((state) => state.items);
  const { data: products = [], error, isPending } = useProducts();
  const hasItems = items.length > 0;

  return (
    <main className="container">
      <h1>Cart</h1>
      {!hasItems && <p>Cart is empty</p>}
      {hasItems && isPending && <p>Loading…</p>}
      {hasItems && error && (
        <p className="catalog-error" role="alert">
          Failed products loading: {error.message}
        </p>
      )}
      {hasItems && !isPending && !error && (
        <ul className="cart-list" aria-label="Products in cart">
          {items.map((item) => {
            const product = products.find((candidate) => candidate.id === item.id);

            return (
              <li className="cart-list__item" key={item.id}>
                <span>{product?.title ?? `Product #${item.id}`}</span>
                <span className="price">
                  {product ? formatPrice(product.price) : 'Price unavailable'}
                </span>
                <span>Quantity: {item.quantity}</span>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}

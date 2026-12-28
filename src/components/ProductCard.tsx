import type { Product } from '../types/product';
import { useCartStore } from '../store/useCartStore';
import { formatPrice } from '../utilities/formatPrice';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <article className="ep-product-card">
      <div className="product-card__img">
        <img width={300} height={300} src={product.image} alt={product.title} loading="lazy" />
      </div>
      <div className="product-card__content">
        <h2 className="product-card__title">{product.title}</h2>
        <span className="price">{formatPrice(product.price)}</span>
        <button
          type="button"
          className="product-card__add"
          onClick={() => addItem(product.id)}
          aria-label={`Добавить ${product.title} в корзину`}
        >
          Добавить в корзину
        </button>
      </div>
    </article>
  );
}

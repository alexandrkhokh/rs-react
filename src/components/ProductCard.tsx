import type { Product } from '../types/product';

const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'USD',
});

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="ep-product-card">
      <div className="product-card__img">
        <img width={300} height={300} src={product.image} alt={product.title} loading="lazy" />
      </div>
      <div className="product-card__content">
        <h2 className="product-card__title">{product.title}</h2>
        <span className="price">{priceFormatter.format(product.price)}</span>
      </div>
    </article>
  );
}

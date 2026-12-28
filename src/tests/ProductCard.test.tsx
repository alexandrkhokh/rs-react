import { render, screen } from '@testing-library/react';
import type { Product } from '../types/product';
import { ProductCard } from '../components/ProductCard';

const product: Product = {
  id: 1,
  title: 'Test product',
  price: 10.99,
  description: 'Test description',
  category: 'Test category',
  image: 'https://example.com/product.jpg',
};

describe('ProductCard', () => {
  it('renders the product title', () => {
    render(<ProductCard product={product} />);

    expect(screen.getByRole('heading', { name: product.title })).toBeInTheDocument();
  });

  it('renders the product image with alt text', () => {
    render(<ProductCard product={product} />);

    const image = screen.getByRole('img', { name: product.title });
    expect(image).toHaveAttribute('src', product.image);
  });

  it('formats the price in USD', () => {
    render(<ProductCard product={product} />);

    expect(
      screen.getByText((content) => content.replaceAll(/\s+/gu, ' ') === '10,99 $'),
    ).toBeInTheDocument();
  });
});

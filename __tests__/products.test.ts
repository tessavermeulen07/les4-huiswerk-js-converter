import { createProduct, applyDiscount, getExpensiveProducts, formatPrice, rateProduct } from '../src/products';
import type { Category } from '../src/products';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string | null;
  inStock: boolean;
  rating: number | null;
}

describe('Product Management', () => {
  test('createProduct creates a product with valid category', () => {
    const product = createProduct('Laptop', 999.99, 'electronics', 'A powerful laptop') as Product;

    expect(product.name).toBe('Laptop');
    expect(product.price).toBe(999.99);
    expect(product.category).toBe('electronics');
    expect(product.description).toBe('A powerful laptop');
    expect(product.inStock).toBe(true);
    expect(product.rating).toBeNull();
    expect(product.id).toBeDefined();
  });

  test('createProduct throws error for invalid category', () => {
    expect(() => {
      createProduct('Mystery Item', 99.99, 'invalid-category' as Category, 'Unknown');
    }).toThrow('Invalid category: invalid-category');
  });

  test('applyDiscount correctly reduces product price', () => {
    const product = createProduct('Book', 20.00, 'books') as Product;
    const discounted = applyDiscount(product, 25) as Product;

    expect(discounted.price).toBe(15.00);
    expect(discounted.name).toBe('Book');
  });

  test('formatPrice returns formatted price string with currency symbol', () => {
    expect(formatPrice(19.99, 'EUR')).toBe('€19.99');
    expect(formatPrice(29.99, 'USD')).toBe('$29.99');
    expect(formatPrice(24.99, 'GBP')).toBe('£24.99');
  });

  test('getExpensiveProducts filters products by minimum price', () => {
    const product1 = createProduct('Shirt', 29.99, 'clothing') as Product;
    const product2 = createProduct('Pants', 79.99, 'clothing') as Product;
    const product3 = createProduct('Shoes', 119.99, 'clothing') as Product;
    const products: Product[] = [product1, product2, product3];

    const expensive = getExpensiveProducts(products, 75.00);
    expect(expensive).toHaveLength(2);
    expect(expensive[0].price).toBe(79.99);
  });

  test('rateProduct assigns a rating between 1 and 5', () => {
    const product = createProduct('Soccer Ball', 49.99, 'sports') as Product;
    const rated = rateProduct(product, 4) as Product;

    expect(rated.rating).toBe(4);
  });

  test('rateProduct throws error for invalid rating', () => {
    const product = createProduct('Tennis Racket', 89.99, 'sports') as Product;

    expect(() => {
      rateProduct(product, 6);
    }).toThrow('Rating must be between 1 and 5');
  });
});

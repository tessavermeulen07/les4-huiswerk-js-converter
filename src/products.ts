// Product Management

export type Category = "electronics" | "clothing" | "food" | "books" | "sports";

export const CATEGORIES: Category[] = ["electronics", "clothing", "food", "books", "sports"];

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description?: string | null;
  inStock: boolean;
  rating: number | null;
}

export function createProduct(
  name: string,
  price: number,
  category: Category,
  description?: string | null): Product {
  if (!CATEGORIES.includes(category)) {
    throw new Error(`Invalid category: ${category}`);
  }
  return {
    id: Math.random().toString(36).substr(2, 9),
    name,
    price,
    category,
    description: description ?? null,
    inStock: true,
    rating: null,
  };
}

export function applyDiscount(product: Product, percentage: number): Product {
  if (percentage < 0 || percentage > 100) {
    throw new Error("Discount must be between 0 and 100");
  }
  const discountedPrice = product.price * (1 - percentage / 100);
  return { ...product, price: Math.round(discountedPrice * 100) / 100 };
}

export function getExpensiveProducts(products: Product[], minPrice: number): Product[] {
  return products.filter(product => product.price >= minPrice);
}

export function formatPrice(price: number, currency: string): string {
  const currencySymbols = { EUR: "€", USD: "$", GBP: "£" };
  const symbol = currencySymbols[currency as keyof typeof currencySymbols] || currency;
  return `${symbol}${price.toFixed(2)}`;
}

export function rateProduct(product: Product, rating: number): Product {
  if (rating < 1 || rating > 5) {
    throw new Error("Rating must be between 1 and 5");
  }
  return { ...product, rating };
}


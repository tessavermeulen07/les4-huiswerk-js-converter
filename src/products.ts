// Product Management

const CATEGORIES = ["electronics", "clothing", "food", "books", "sports"];

function createProduct(name, price, category, description) {
  if (!CATEGORIES.includes(category)) {
    throw new Error(`Invalid category: ${category}`);
  }
  return {
    id: Math.random().toString(36).substr(2, 9),
    name,
    price,
    category,
    description: description || null,
    inStock: true,
    rating: null
  };
}

function applyDiscount(product, percentage) {
  if (percentage < 0 || percentage > 100) {
    throw new Error("Discount must be between 0 and 100");
  }
  const discountedPrice = product.price * (1 - percentage / 100);
  return { ...product, price: Math.round(discountedPrice * 100) / 100 };
}

function getExpensiveProducts(products, minPrice) {
  return products.filter(product => product.price >= minPrice);
}

function formatPrice(price, currency) {
  const currencySymbols = { EUR: "€", USD: "$", GBP: "£" };
  const symbol = currencySymbols[currency] || currency;
  return `${symbol}${price.toFixed(2)}`;
}

function rateProduct(product, rating) {
  if (rating < 1 || rating > 5) {
    throw new Error("Rating must be between 1 and 5");
  }
  return { ...product, rating };
}

module.exports = { createProduct, applyDiscount, getExpensiveProducts, formatPrice, rateProduct, CATEGORIES };

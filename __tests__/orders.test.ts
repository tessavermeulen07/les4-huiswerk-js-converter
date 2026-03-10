import { createOrder, calculateTotal, updateOrderStatus, getOrdersByUser, getOrdersByStatus } from '../src/orders';
import { createUser } from '../src/users';
import { createProduct } from '../src/products';

interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  isActive: boolean;
  createdAt: Date;
}

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string | null;
  inStock: boolean;
  rating: number | null;
}

interface Order {
  id: string;
  userId: string;
  products: Array<{ productId: string; name: string; price: number }>;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt: Date;
}

describe('Order Management', () => {
  test('createOrder creates an order with pending status', () => {
    const user = createUser('John', 'john@example.com', 28) as User;
    const product = createProduct('Keyboard', 79.99, 'electronics') as Product;
    const order = createOrder(user, [product]) as Order;

    expect(order.userId).toBe(user.id);
    expect(order.status).toBe('pending');
    expect(order.total).toBe(79.99);
    expect(order.products).toHaveLength(1);
    expect(order.id).toBeDefined();
  });

  test('calculateTotal sums product prices', () => {
    const product1 = createProduct('Mouse', 29.99, 'electronics') as Product;
    const product2 = createProduct('Monitor', 199.99, 'electronics') as Product;
    const total = calculateTotal([product1, product2]);

    // expect(total).toBe(229.98);
    expect(total).toBeCloseTo(229.98, 2);
  });

  test('updateOrderStatus transitions from pending to processing', () => {
    const user = createUser('Jane', 'jane@example.com', 32) as User;
    const product = createProduct('Headphones', 149.99, 'electronics') as Product;
    const order = createOrder(user, [product]) as Order;

    const updated = updateOrderStatus(order, 'processing') as Order;
    expect(updated.status).toBe('processing');
  });

  test('updateOrderStatus throws error for invalid transitions', () => {
    const user = createUser('Mike', 'mike@example.com', 35) as User;
    const product = createProduct('Desk', 299.99, 'electronics') as Product;
    const order = createOrder(user, [product]) as Order;

    expect(() => {
      updateOrderStatus(order, 'delivered');
    }).toThrow('Cannot transition from pending to delivered');
  });

  test('getOrdersByUser filters orders by user ID', () => {
    const user1 = createUser('Alice', 'alice@example.com', 27) as User;
    const user2 = createUser('Bob', 'bob@example.com', 30) as User;
    const product = createProduct('Chair', 199.99, 'electronics') as Product;

    const order1 = createOrder(user1, [product]) as Order;
    const order2 = createOrder(user2, [product]) as Order;
    const orders: Order[] = [order1, order2];

    const userOrders = getOrdersByUser(orders, user1.id);
    expect(userOrders).toHaveLength(1);
    expect(userOrders[0].userId).toBe(user1.id);
  });

  test('getOrdersByStatus filters orders by status', () => {
    const user = createUser('Carol', 'carol@example.com', 29) as User;
    const product = createProduct('Cable', 9.99, 'electronics') as Product;

    const order1 = createOrder(user, [product]) as Order;
    const order2 = createOrder(user, [product]) as Order;
    const updatedOrder2 = updateOrderStatus(order2, 'processing') as Order;
    const orders: Order[] = [order1, updatedOrder2];

    const pending = getOrdersByStatus(orders, 'pending');
    expect(pending).toHaveLength(1);
    expect(pending[0].status).toBe('pending');
  });
});

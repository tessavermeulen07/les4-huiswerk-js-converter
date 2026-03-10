// Order Management

import type { User } from "./users";
import type { Product } from "./products";

type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

interface Order {
  id: string;
  userId: string;
  products: Array<{ productId: string; name: string; price: number }>;
  total: number;
  status: OrderStatus;
  createdAt: Date;
}

export function createOrder(user: User, products: Product[]): Order {
  return {
    id: Math.random().toString(36).substr(2, 9),
    userId: user.id,
    products: products.map(p => ({ productId: p.id, name: p.name, price: p.price })),
    total: calculateTotal(products),
    status: "pending",
    createdAt: new Date()
  };
}

export function calculateTotal(products: Product[]): number {
  return products.reduce((sum, product) => sum + product.price, 0);
}

export function updateOrderStatus(order: Order, newStatus: OrderStatus): Order {
  const validTransitions: Record<OrderStatus, OrderStatus[]> = {
    pending: ["processing", "cancelled"],
    processing: ["shipped", "cancelled"],
    shipped: ["delivered"],
    delivered: [],
    cancelled: []
  };

  if (!validTransitions[order.status].includes(newStatus)) {
    throw new Error(`Cannot transition from ${order.status} to ${newStatus}`);
  }

  return { ...order, status: newStatus };
}

export function getOrdersByUser(orders: Order[], userId: string) {
  return orders.filter(order => order.userId === userId);
}

export function getOrdersByStatus(orders: Order[], status: OrderStatus) {
  return orders.filter(order => order.status === status);
}


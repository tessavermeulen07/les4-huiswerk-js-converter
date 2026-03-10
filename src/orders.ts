// Order Management

function createOrder(user, products) {
  return {
    id: Math.random().toString(36).substr(2, 9),
    userId: user.id,
    products: products.map(p => ({ productId: p.id, name: p.name, price: p.price })),
    total: calculateTotal(products),
    status: "pending",
    createdAt: new Date()
  };
}

function calculateTotal(products) {
  return products.reduce((sum, product) => sum + product.price, 0);
}

function updateOrderStatus(order, newStatus) {
  const validTransitions = {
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

function getOrdersByUser(orders, userId) {
  return orders.filter(order => order.userId === userId);
}

function getOrdersByStatus(orders, status) {
  return orders.filter(order => order.status === status);
}

module.exports = { createOrder, calculateTotal, updateOrderStatus, getOrdersByUser, getOrdersByStatus };

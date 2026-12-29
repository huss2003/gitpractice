const orders = [];

function validate(order) {
  if (!order.items || order.items.length === 0) throw new Error('order has no items');
  return true;
}

function total(order) {
  return order.items.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function addOrder(order) {
  validate(order);
  orders.push(order);
  return orders.length;
}

function listOrders() {
  return orders;
}

module.exports = { validate, total, addOrder, listOrders };

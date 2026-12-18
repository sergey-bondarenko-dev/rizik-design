import { cartSubtotal, clearCart } from './cart.js';
import { rememberAccountOrder, readAccountOrder } from './demo-account.js';

const orderKey = 'rizhik-demo-order';
export const deliveryOptions = {
  delivery: { label: 'Доставка', price: 590 },
  pickup: { label: 'Самовывоз', price: 0 },
};
export const paymentLabel = 'Онлайн на сайте';

export function completeDemoOrder(items, { delivery, name, phone, email, address, note }) {
  const order = {
    id: crypto.randomUUID().slice(0, 8).toUpperCase(),
    date: new Date().toISOString(),
    items,
    subtotal: cartSubtotal(items),
    shipping: deliveryOptions[delivery].price,
    delivery, name, phone, email, address, note,
  };
  sessionStorage.setItem(orderKey, JSON.stringify(order));
  rememberAccountOrder(order);
  clearCart();
  return order;
}

export function readDemoOrder(id) {
  try {
    const order = JSON.parse(sessionStorage.getItem(orderKey) || 'null');
    return order?.id === id && Array.isArray(order.items) ? order : readAccountOrder(id);
  } catch {
    return null;
  }
}

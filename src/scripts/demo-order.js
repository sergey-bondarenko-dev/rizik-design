import { completeDemoOrder as completeGuestOrder, readDemoOrder as readGuestOrder } from './guest-order.js';
import { rememberAccountOrder, readAccountOrder } from './demo-account.js';

export { deliveryOptions, paymentLabel } from './guest-order.js';

export function completeDemoOrder(items, details) {
  const order = completeGuestOrder(items, details);
  rememberAccountOrder(order);
  return order;
}

export function readDemoOrder(id) {
  try {
    return readGuestOrder(id) ?? readAccountOrder(id);
  } catch {
    return null;
  }
}

const key = 'rizhik-demo-cart-v1';
let memory = [];
const priceFormatter = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 2, minimumFractionDigits: 0 });

export const formatPrice = amount => priceFormatter.format(amount);
export const cartSubtotal = items => items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(stored) ? stored.filter(item => item && typeof item.id === 'string' && typeof item.name === 'string' && Number.isFinite(item.price) && item.price >= 0 && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch { return memory; }
}

export function changeCart(product, quantity) {
  const items = readCart();
  const index = items.findIndex(item => item.id === product.id);
  if (quantity <= 0) { if (index >= 0) items.splice(index, 1); }
  else if (index >= 0) items[index] = { ...items[index], quantity };
  else items.push({ ...product, quantity });
  saveCart(items);
}

function saveCart(items) {
  memory = items;
  try { localStorage.setItem(key, JSON.stringify(items)); } catch {}
  window.dispatchEvent(new CustomEvent('rizhik-cart-change'));
}

export function clearCart() {
  saveCart([]);
}

export function openCart(trigger) {
  window.dispatchEvent(new CustomEvent('rizhik-cart-open', { detail: { trigger } }));
}

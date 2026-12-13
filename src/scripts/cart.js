const key = 'rizhik-demo-cart-v1';
let memory = [];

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
  memory = items;
  try { localStorage.setItem(key, JSON.stringify(items)); } catch {}
  window.dispatchEvent(new CustomEvent('rizhik-cart-change'));
}

export function openCart(trigger) {
  window.dispatchEvent(new CustomEvent('rizhik-cart-open', { detail: { trigger } }));
}

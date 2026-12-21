const accountKey = 'rizhik-demo-account-v1';
const ordersKey = 'rizhik-demo-account-orders-v1';

export function readAccount() {
  try {
    return JSON.parse(sessionStorage.getItem(accountKey) || localStorage.getItem(accountKey) || 'null');
  } catch { return null; }
}

export function prefillAccountCheckout(form) {
  const account = readAccount();
  if (!account) return;
  for (const name of ['name', 'phone', 'email', 'address']) {
    const input = form.querySelector(`[name="${name}"]`);
    if (input) input.value = account[name] || '';
  }
}

export function saveAccount(account, remember = !!localStorage.getItem(accountKey)) {
  sessionStorage.setItem(accountKey, JSON.stringify(account));
  if (remember) localStorage.setItem(accountKey, JSON.stringify(account));
  else localStorage.removeItem(accountKey);
  window.dispatchEvent(new Event('rizhik-account-change'));
}

export function signInDemo(login, remember = false) {
  const identity = login.trim().toLocaleLowerCase('ru');
  saveAccount({
    id: identity,
    name: 'Иван Иванов',
    email: identity.includes('@') ? identity : '',
    phone: '',
    address: '',
  }, remember);
}

export function signOutDemo() {
  sessionStorage.removeItem(accountKey);
  localStorage.removeItem(accountKey);
  window.dispatchEvent(new Event('rizhik-account-change'));
}

function readOrders() {
  try {
    const orders = JSON.parse(sessionStorage.getItem(ordersKey) || '[]');
    return Array.isArray(orders) ? orders : [];
  } catch { return []; }
}

export function rememberAccountOrder(order) {
  const account = readAccount();
  if (!account) return;
  sessionStorage.setItem(ordersKey, JSON.stringify([...readOrders(), { ...order, accountId: account.id }]));
}

export function readAccountOrders() {
  const account = readAccount();
  return account ? readOrders().filter(order => order.accountId === account.id).reverse() : [];
}

export function readAccountOrder(id) {
  return readAccountOrders().find(order => order.id === id) || null;
}

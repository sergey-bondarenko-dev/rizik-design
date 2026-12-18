import { changeCart, formatPrice } from './cart.js';

const actionLabels = {
  minus: 'Уменьшить количество',
  plus: 'Увеличить количество',
  remove: 'Удалить из корзины',
};

const isLocalPath = value => typeof value === 'string' && /^\/(?![\/\\])/.test(value);

export function renderOrderItems(container, items, focusFallback) {
  const list = container.querySelector('ul');
  const template = container.querySelector('template');
  const focused = list.contains(document.activeElement) ? document.activeElement : null;
  const rows = new Map();
  const fragment = document.createDocumentFragment();

  for (const item of items) {
    const row = template.content.cloneNode(true);
    const image = row.querySelector('[data-image]');
    if (isLocalPath(item.image)) {
      image.src = item.image;
      image.hidden = false;
    }

    const name = row.querySelector('[data-name]');
    name.textContent = item.name;
    if (isLocalPath(item.href)) name.href = item.href;
    const quantity = row.querySelector('[data-quantity]');
    const unitPrice = `${formatPrice(item.price)} / ${item.unit || 'шт.'}`;
    row.querySelector('[data-unit]').textContent = quantity ? unitPrice : `${item.quantity} × ${unitPrice}`;
    row.querySelector('[data-line]').textContent = formatPrice(item.price * item.quantity);

    if (quantity) {
      quantity.textContent = item.quantity;
      row.querySelector('[role="group"]').setAttribute('aria-label', `Количество: ${item.name}`);
      row.querySelectorAll('[data-action]').forEach(button => {
        const action = button.dataset.action;
        button.dataset.itemId = item.id;
        button.setAttribute('aria-label', `${actionLabels[action]}: ${item.name}`);
        button.addEventListener('click', () => {
          const nextQuantity = { minus: item.quantity - 1, plus: item.quantity + 1, remove: 0 };
          changeCart(item, nextQuantity[action]);
        });
      });
    }
    rows.set(item.id, row.firstElementChild);
    fragment.append(row);
  }

  list.replaceChildren(fragment);
  if (focused instanceof HTMLElement) {
    const row = rows.get(focused.dataset.itemId);
    const target = row?.querySelector(`[data-action="${focused.dataset.action}"]`) || focusFallback?.();
    target?.focus({ preventScroll: true });
  }
}

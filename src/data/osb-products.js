// Demonstration data for the OSB catalog and product page.
const examples = [
  { thickness: 9, size: '1250 × 2500', brand: 'Пример A', price: 690, badge: 'Новинка' },
  { thickness: 12, size: '1250 × 2500', brand: 'Пример B', price: 850, badge: 'Наш выбор', summary: 'Листовая плита для обшивки каркаса и устройства сплошных оснований.' },
  { thickness: 15, size: '1250 × 2500', brand: 'Пример A', price: 1120, availability: 'out-of-stock' },
  { thickness: 18, size: '1250 × 2500', brand: 'Пример C', price: 1390 },
  { thickness: 22, size: '1250 × 2500', brand: 'Пример B', price: 1680 },
  { thickness: 9, size: '1220 × 2440', brand: 'Пример C', price: 730 },
  { thickness: 12, size: '1220 × 2440', brand: 'Пример A', price: 920 },
  { thickness: 15, size: '1220 × 2440', brand: 'Пример B', price: 1190 },
  { thickness: 18, size: '1220 × 2440', brand: 'Пример A', price: 1450 },
  { thickness: 22, size: '1220 × 2440', brand: 'Пример C', price: 1720 },
  { thickness: 12, size: '1250 × 2500', brand: 'Пример C', price: 890 },
  { thickness: 18, size: '1250 × 2500', brand: 'Пример B', price: 1420 },
];

export const osbProducts = examples.map((product, index) => ({
  ...product,
  id: `osb-demo-${index}`,
  sku: `DEMO-OSB-${String(index + 1).padStart(3, '0')}`,
  name: `Плита ОСБ-3 ${product.thickness} мм, ${product.size} мм`,
  stock: product.availability ?? 'in-stock',
  attributes: {
    type: 'ОСБ-3',
    brand: product.brand,
    thickness: `${product.thickness} мм`,
    size: `${product.size} мм`,
    ...(index === 1 && { edge: 'Прямая' }),
  },
  ...(index === 1 && { display: { detail: ['brand', 'thickness', 'size', 'edge'] } }),
}));

const labels = { type: 'Тип', brand: 'Производитель', thickness: 'Толщина', size: 'Размер листа', edge: 'Кромка' };
const defaults = { catalog: [], detail: ['brand'] };
const categoryDisplay = { catalog: ['brand'], detail: ['brand', 'thickness', 'size'] };

export function visibleProductAttributes(product, surface) {
  const keys = product.display?.[surface] ?? categoryDisplay[surface] ?? defaults[surface];
  return productAttributes(product, keys);
}

export function productAttributes(product, keys = Object.keys(labels)) {
  return keys.filter(key => product.attributes[key]).map(key => ({
    label: labels[key],
    value: product.attributes[key],
  }));
}

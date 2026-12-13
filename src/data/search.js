// Данные для поиска в прототипе; не являются ассортиментом магазина.
export const searchProducts = [
  { name: 'Плита ОСБ-3 12 мм, 1250 × 2500 мм', price: '850', unit: 'шт.', image: 'osb', href: '/product/plita-osb-3-12/', productId: 'osb-demo-1', terms: 'osb осб осп плита листовой материал' },
  { name: 'Плита ОСБ-3 9 мм, 1250 × 2500 мм', price: '690', unit: 'шт.', image: 'osb', href: '/product/plita-osb-3-12/', productId: 'osb-demo-0', terms: 'osb осб осп плита листовой материал' },
  { name: 'Цемент портландский, 25 кг', price: '360', unit: 'мешок', image: 'cement', href: '/product/plita-osb-3-12/', terms: 'цемент смесь строительная' },
  { name: 'Шуруп по дереву', price: '190', unit: 'уп.', image: 'screws', href: '/product/plita-osb-3-12/', terms: 'шуруп саморез крепеж крепёж' },
  { name: 'Дрель-шуруповёрт аккумуляторная', price: '4 990', unit: 'шт.', image: 'drill', href: '/product/plita-osb-3-12/', terms: 'дрель шуруповерт шуруповёрт инструмент' },
];

export function matchesSearch(product, query) {
  const normalize = value => value.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const text = normalize(`${product.name} ${product.terms}`);
  return words.length > 0 && words.every(word => text.includes(word));
}

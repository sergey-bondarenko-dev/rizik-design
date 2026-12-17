// Sample metadata for product collections without a category fixture.
export function demoProductPresentation(product, index) {
  const brands = ['Пример A', 'Пример B', 'Пример C'];
  return {
    attributes: [{ label: 'Производитель', value: product.brand ?? brands[index % brands.length] }],
    stock: product.stock ?? (index % 5 === 3 ? 'unknown' : 'in-stock'),
    badge: product.badge ?? (index % 5 === 0 ? 'Наш выбор' : index % 5 === 2 ? 'Новинка' : undefined),
  };
}

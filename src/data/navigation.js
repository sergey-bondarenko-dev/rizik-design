import timber from '../assets/hero/tile-timber.png';
import osb from '../assets/products/osb-generated.png';
import cement from '../assets/products/cement-generated.png';
import drill from '../assets/products/drill-generated.png';
import screws from '../assets/products/screws-generated.png';

// Категории предоставлены пользователем; подразделы приведены для примера.
export const categories = [
  { title: 'Пиломатериалы', image: timber, imageScale: 1.7, groups: [{ title: 'Деревянные материалы', items: ['Брус', 'Доски', 'Рейки'] }] },
  { title: 'Металлопрокат', groups: [{ title: 'Металлопрокат', items: ['Трубы профильные', 'Уголки', 'Арматура'] }] },
  { title: 'Листовые материалы', image: osb, groups: [
    { title: 'Древесные плиты', items: ['Плиты ОСБ', 'Фанера', 'ДСП', 'ДВП'] },
    { title: 'Листовые материалы', items: ['Гипсокартон', 'Гипсоволокно'] },
  ] },
  { title: 'Строительные смеси', image: cement, groups: [{ title: 'Сухие смеси', items: ['Штукатурки', 'Шпаклёвки', 'Клеевые смеси'] }] },
  { title: 'Поликарбонат', groups: [{ title: 'Поликарбонат', items: ['Сотовый поликарбонат', 'Монолитный поликарбонат', 'Профили для поликарбоната'] }] },
  { title: 'Инструмент', image: drill, groups: [{ title: 'Инструмент', items: ['Дрели', 'Шуруповёрты', 'Молотки'] }] },
  { title: 'Инженерные системы', groups: [{ title: 'Инженерные системы', items: ['Трубы и фитинги', 'Водоснабжение', 'Вентиляция'] }] },
  { title: 'Отделочные материалы', groups: [{ title: 'Отделочные материалы', items: ['Краски', 'Грунтовки', 'Плитка'] }] },
  { title: 'Крепёж', image: screws, groups: [{ title: 'Крепёж', items: ['Саморезы', 'Гвозди', 'Болты и гайки'] }] },
  { title: 'Хозяйственные товары', groups: [{ title: 'Хозяйственные товары', items: ['Уборочный инвентарь', 'Вёдра и ёмкости', 'Рабочие перчатки'] }] },
];

export function categoryHref(title) {
  if (title === 'Листовые материалы' || title === 'Плиты ОСБ') return '/catalog/listovye-materialy/plity-osb/';
  const demoQueries = {
    'Строительные смеси': 'цемент',
    'Дрели': 'дрель',
    'Шуруповёрты': 'шуруповёрт',
    'Саморезы': 'саморез',
  };
  return `/search/?q=${encodeURIComponent(demoQueries[title] || title)}`;
}

export const infoLinks = [
  { title: 'Доставка и оплата', href: '/delivery/' },
  { title: 'О магазине', href: '/about/' },
  { title: 'Контакты', href: '/contacts/' },
];

// Быстрые ссылки верхнего меню: категории и информационные страницы.
export const primaryLinks = [
  ...['Плиты ОСБ', 'Крепёж', 'Инструмент'].map(title => ({ title, href: categoryHref(title) })),
  ...infoLinks,
];

import timber from '../assets/hero/tile-timber.png';
import osb from '../assets/products/osb-generated.png';
import cement from '../assets/products/cement-generated.png';
import drill from '../assets/products/drill-generated.png';
import screws from '../assets/products/screws-generated.png';

// Подразделы строительных материалов из предыдущей версии прототипа.
export const buildingMaterialGroups = [
  { title: 'Пиломатериалы', image: timber, imageScale: 1.7, items: ['Брус', 'Доски', 'Рейки'] },
  { title: 'Металлопрокат', items: ['Трубы профильные', 'Уголки', 'Арматура'] },
  { title: 'Листовые материалы', image: osb, items: ['Плиты ОСБ', 'Фанера', 'ДСП', 'ДВП', 'Гипсокартон', 'Гипсоволокно'] },
  { title: 'Строительные смеси', image: cement, items: ['Штукатурки', 'Шпаклёвки', 'Клеевые смеси'] },
  { title: 'Поликарбонат', items: ['Сотовый поликарбонат', 'Монолитный поликарбонат', 'Профили для поликарбоната'] },
];

// Верхний уровень согласован с перечнем заказчика. Подразделы — демонстрационные.
export const categories = [
  {
    title: 'Строительные материалы',
    image: osb,
    groups: buildingMaterialGroups,
    items: buildingMaterialGroups.map(group => group.title),
  },
  { title: 'Инструмент', image: drill, groups: [{ title: 'Инструмент', items: ['Дрели', 'Шуруповёрты', 'Молотки'] }] },
  { title: 'Электрика', groups: [] },
  { title: 'Инженерные системы', groups: [{ title: 'Инженерные системы', items: ['Трубы и фитинги', 'Водоснабжение', 'Вентиляция'] }] },
  { title: 'Отделка и интерьер', groups: [{ title: 'Отделочные материалы', items: ['Краски', 'Грунтовки', 'Плитка'] }] },
  { title: 'Сантехника', groups: [] },
  { title: 'Крепёж', image: screws, groups: [{ title: 'Крепёж', items: ['Саморезы', 'Гвозди', 'Болты и гайки'] }] },
  { title: 'Сад и огород', groups: [] },
  { title: 'Хозтовары', groups: [{ title: 'Хозтовары', items: ['Уборочный инвентарь', 'Вёдра и ёмкости', 'Рабочие перчатки'] }] },
  { title: 'Столярные изделия', groups: [] },
  { title: 'Топливные брикеты', groups: [] },
];

export function categoryHref(title) {
  if (title === 'Строительные материалы') return '/catalog/stroitelnye-materialy/';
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

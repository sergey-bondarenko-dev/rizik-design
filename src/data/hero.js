// Демонстрационное содержимое: адреса, изображения и подборка заменяются данными проекта.
import boards from '../assets/hero/slide-osb.png';
import timber from '../assets/hero/slide-timber.png';
import mascotMix from '../assets/hero/slide-mascot-mix.png';
import mascotMixMobile from '../assets/hero/slide-mascot-mix-mobile.png';
import tileTimber from '../assets/hero/tile-timber.png';
import tileMix from '../assets/hero/tile-mix.png';
import tileFasteners from '../assets/hero/tile-fasteners.png';
import tileOsb from '../assets/hero/tile-osb.png';

export const slides = [
  { title: 'Строительные смеси', description: 'Сухие смеси для строительства и ремонта', image: mascotMix, imageMobile: mascotMixMobile, href: '/catalog/listovye-materialy/plity-osb/', cta: 'Смотреть товары' },
  { title: 'Листовые материалы', description: 'Плиты ОСБ и фанера для строительства и ремонта', image: boards, href: '/catalog/listovye-materialy/plity-osb/', cta: 'Смотреть товары' },
  { title: 'Пиломатериалы', description: 'Брус и доска для строительства и ремонта', image: timber, href: '/catalog/listovye-materialy/plity-osb/', cta: 'Смотреть товары' },
  { title: 'Пример длинного баннера', description: 'Демонстрационный текст для проверки высоты баннера: несколько строк описания помогают увидеть, как слайдер ведёт себя при разном объёме содержимого на мобильном и широком экране.', image: boards, href: '/catalog/listovye-materialy/plity-osb/', cta: 'Смотреть товары' },
];

export const featureLinks = [
  { title: 'Пиломатериалы', image: tileTimber, imageScale: 1.7, href: '/catalog/listovye-materialy/plity-osb/' },
  { title: 'Строительные смеси', image: tileMix, imageScale: 1, href: '/catalog/listovye-materialy/plity-osb/' },
  { title: 'Крепёж', image: tileFasteners, imageScale: 1, href: '/catalog/listovye-materialy/plity-osb/' },
  { title: 'Как выбрать ОСБ', image: tileOsb, imageScale: 1.5, href: '/articles/kak-vybrat-osb/' },
];

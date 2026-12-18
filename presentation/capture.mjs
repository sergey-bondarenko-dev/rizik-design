import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const output = resolve('public/presentation/screenshots');
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const root = 'http://127.0.0.1:4321';

async function prepare(page, path) {
  const url = new URL(path, root);
  url.searchParams.set('preview-frame', '1');
  await page.goto(url.href, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: 'astro-dev-toolbar, [data-dev-tools] { display: none !important; }' });
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].filter(image => image.complete).map(image => image.decode().catch(() => {}))); });
}
async function shot(page, name) { await page.screenshot({ path: resolve(output, `${name}.png`), animations: 'disabled' }); }

for (const [label, viewport] of [['desktop', { width: 1440, height: 1000 }], ['mobile', { width: 375, height: 844 }]]) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, reducedMotion: 'reduce', locale: 'ru-RU' });
  const page = await context.newPage();
  await prepare(page, '/');
  await shot(page, `home-${label}`);
  await page.locator('[data-cart-open]').click();
  await page.locator('[data-cart-dialog][open]').waitFor();
  await page.locator('[data-cart-empty] img').evaluate(image => { image.loading = 'eager'; return image.decode(); });
  await shot(page, `empty-cart-${label}`);
  await page.locator('[data-cart-close]').click();
  if (label === 'desktop') {
    await page.locator('#header-search').fill('осб');
    await page.locator('#header-search-suggestions [data-search-option]:visible').first().waitFor();
    await page.locator('#header-search-suggestions [data-search-option]:visible img').evaluateAll(images => Promise.all(images.map(image => image.decode())));
    await shot(page, 'search-suggestions-desktop');
  } else {
    await page.locator('[data-mobile-search-open]').click();
    await page.locator('#mobile-search-input').fill('осб');
    await page.locator('#mobile-search-suggestions [data-search-option]:visible').first().waitFor();
    await page.locator('#mobile-search-suggestions [data-search-option]:visible img').evaluateAll(images => Promise.all(images.map(image => image.decode())));
    await shot(page, 'search-suggestions-mobile');
    await page.locator('[data-mobile-search-close]').click();
  }
  await prepare(page, '/catalog/listovye-materialy/plity-osb/');
  await shot(page, `catalog-${label}`);
  if (label === 'mobile') {
    await page.locator('[data-open-filters]').click();
    await shot(page, 'filters-mobile');
    await page.locator('[data-close-filters]').click();
  }
  await prepare(page, '/product/plita-osb-3-12/');
  await shot(page, `product-${label}`);
  await page.locator('[data-product-page] [data-purchase-add]').first().click();
  await page.locator('[data-cart-open]').click();
  await page.locator('[data-cart-dialog][open]').waitFor();
  await shot(page, `cart-${label}`);
  await page.locator('[data-cart-close]').click();
  await prepare(page, '/checkout/');
  await page.locator('[data-checkout-content]:not([hidden])').waitFor();
  await shot(page, `checkout-${label}`);
  await context.close();
}
await browser.close();
console.log(`Screenshots saved to ${output}`);

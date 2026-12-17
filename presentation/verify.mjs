import { chromium } from 'playwright-core';

const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
for (const width of [1440, 375, 320]) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:4321/presentation/?preview-frame=1', { waitUntil: 'networkidle' });
  const result = await page.evaluate(async () => {
    await Promise.all([...document.querySelectorAll('.screen img')].map(img => { img.loading = 'eager'; return img.decode().catch(() => {}); }));
    return { title: document.querySelector('h1')?.textContent, screenshots: document.querySelectorAll('.screen img').length, brokenImages: [...document.querySelectorAll('.screen img')].filter(img => !img.naturalWidth).length, overflow: document.documentElement.scrollWidth > innerWidth };
  });
  if (width !== 320) await page.screenshot({ path: `public/presentation/screenshots/presentation-${width}.png`, animations: 'disabled' });
  console.log(JSON.stringify({ width, ...result, errors }));
  await page.close();
}
await browser.close();

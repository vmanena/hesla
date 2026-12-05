import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

await mkdir('screenshots-output', { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({
    locale: 'cs-CZ',
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    colorScheme: 'light',
  });
  const page = await context.newPage();
  await page.goto('https://vault.bitwarden.eu/#/signup', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.locator('input[type="email"]').first().waitFor({ state: 'visible', timeout: 45000 });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: 'screenshots-output/registrace.png', animations: 'disabled' });
  console.log('Page:', await page.title(), 'Language:', await page.locator('html').getAttribute('lang'));
  await context.close();
} finally {
  await browser.close();
}

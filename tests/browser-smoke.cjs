const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const shots = process.env.SCREENSHOT_DIR || require('node:os').tmpdir();
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  const url = process.env.PORTFOLIO_URL || 'http://127.0.0.1:5173';
  const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  const walk = async () => {
    for (const id of ['work', 'open-source', 'github', 'journey', 'writing', 'contact']) { await page.locator('#' + id).scrollIntoViewIfNeeded(); await page.waitForTimeout(350); }
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise(done => setTimeout(done, 60)); } window.scrollTo({ top: 0, behavior: 'instant' }); });
    await page.waitForTimeout(700);
  };

  for (const scheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.getByRole('heading', { level: 1 }).waitFor();
    await walk();
    await page.screenshot({ path: path.join(shots, `portfolio-desktop-${scheme}.png`), fullPage: true });
  }

  for (const name of ['Threadlane', 'Dioxus Motion', 'doko', 'Sparsha', 'Research Assistant · Lambton College']) await page.getByRole('heading', { name, exact: true }).waitFor();
  assert.equal(await page.locator('.library li').count(), 8);
  assert.ok(await page.getByRole('img', { name: /Threadlane desktop app/ }).evaluate(image => image.complete && image.naturalWidth > 0), 'screenshot loads');

  // Spring playground: presets toggle and the dot moves to the pointer.
  await page.getByRole('button', { name: 'Snappy' }).click();
  assert.equal(await page.getByRole('button', { name: 'Snappy' }).getAttribute('aria-pressed'), 'true');
  const stage = page.locator('.spring-stage');
  await stage.scrollIntoViewIfNeeded();
  await stage.click({ position: { x: 60, y: 60 } });
  await page.waitForTimeout(1500);
  const box = await stage.boundingBox();
  const dot = await page.locator('.spring-dot').boundingBox();
  assert.ok(Math.abs(dot.x + dot.width / 2 - (box.x + 60)) < 6, 'dot settles on the clicked point');

  // Theme toggle flips and persists.
  const before = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.getByRole('button', { name: /Switch to (light|dark) theme/ }).click();
  assert.notEqual(await page.evaluate(() => document.documentElement.dataset.theme), before);

  await page.getByRole('link', { name: 'See the work' }).click();
  assert.equal(new URL(page.url()).hash, '#work');

  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(url, { waitUntil: 'networkidle' });
    await walk();
    assert.ok(await fits(), `overflow at ${width}`);
    await page.screenshot({ path: path.join(shots, `portfolio-mobile-${width}.png`), fullPage: true });
  }

  await page.locator('.posts a').filter({ hasText: 'Building dioxus-motion' }).click();
  await page.getByRole('heading', { name: 'Building dioxus-motion', exact: true }).waitFor();
  assert.equal(await page.locator('.article-code pre').count(), 5);
  await page.reload({ waitUntil: 'networkidle' });
  await page.getByRole('heading', { name: 'Introduction', exact: true }).waitFor();
  await page.locator('.article-contents summary').click();
  await page.getByRole('link', { name: 'Introduction', exact: true }).click();
  assert.ok(new URL(page.url()).hash.endsWith('/section-0'));
  assert.ok(await fits(), 'article mobile overflow');
  await page.screenshot({ path: path.join(shots, 'portfolio-article-mobile.png') });
  await page.getByRole('link', { name: '← Back to all writing', exact: true }).first().click();
  assert.equal(new URL(page.url()).hash, '#writing');
  assert.deepEqual(errors, []);
  await browser.close();
  console.log('Passed desktop light/dark, mobile 390/320px, projects, spring playground, theme toggle, article and console checks.');
})().catch(error => { console.error(error); process.exit(1); });

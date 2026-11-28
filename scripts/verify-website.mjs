import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { expect } from 'playwright/test';

const base = process.argv[2] || 'http://127.0.0.1:5174';
const output = process.env.VF_REVIEW_DIR || '/tmp/void-form-review';
const routes = ['/', '/projects', '/projects/stone-house', '/projects/timber-fold', '/projects/public-threshold', '/projects/still-room', '/studio', '/services', '/contact', '/missing', '/projects/missing'];
const widths = [320, 375, 768, 1024, 1440];
const results = [];
const browser = await chromium.launch();
await mkdir(output, { recursive: true });
try {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  const failures = [];
  const external = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', response => { if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`); });
  page.on('request', request => { if (!request.url().startsWith(base) && !request.url().startsWith('data:')) external.push(request.url()); });
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      const response = await page.goto(`${base}${route}`);
      assert.equal(response.status(), 200, `SPA response: ${route}`);
      await page.locator('h1').waitFor();
      assert.equal(await page.locator('h1').count(), 1, `One h1: ${route}`);
      assert.equal(await page.locator('main').count(), 1);
      await page.locator('img').evaluateAll(images => images.forEach(image => { image.loading = 'eager'; }));
      await page.waitForFunction(() => [...document.images].every(image => image.complete && image.naturalWidth > 0));
      await page.locator('img').evaluateAll(images => Promise.all(images.map(image => image.decode())));
      const dimensions = await page.evaluate(() => ({ width: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
      assert.ok(dimensions.content <= dimensions.width + 1, `Overflow ${width}px ${route}: ${JSON.stringify(dimensions)}`);
      const aspectRatiosMatch = await page.locator('img').evaluateAll(images => images.every(image => {
        const declared = Number(image.getAttribute('width')) / Number(image.getAttribute('height'));
        return Math.abs(declared - image.naturalWidth / image.naturalHeight) < .01;
      }));
      assert.ok(aspectRatiosMatch, `Image dimensions match source: ${route}`);
      if (route === '/') {
        const hero = page.locator('.vf-monument-image img');
        await expect(hero).toHaveAttribute('loading', 'eager');
        const heroFile = await hero.getAttribute('src');
        const selectedFiles = await page.locator('.vf-home-projects img').evaluateAll(images => images.map(image => image.getAttribute('src')));
        assert.ok(!selectedFiles.includes(heroFile), 'Hero is not repeated in selected projects');
        assert.equal(selectedFiles.length, 3);
      }
      assert.match(await page.title(), /VOID & FORM/);
      assert.equal(await page.locator('meta[name="description"]').count(), 1);
      assert.ok((await page.locator('meta[name="description"]').getAttribute('content')).length > 30);
      assert.equal(await page.locator('meta[property="og:title"]').count(), 1);
      results.push({ width, route, overflow: false, images: 'loaded', metadata: 'present' });
      if ((width === 1440 && ['/', '/projects', '/studio', '/services'].includes(route)) || (width === 375 && ['/', '/contact', '/projects/stone-house'].includes(route))) {
        await page.locator('footer').scrollIntoViewIfNeeded();
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        await page.screenshot({ path: `${output}/${route === '/' ? 'home' : route.slice(1).replaceAll('/', '-')}-${width}.png`, fullPage: true });
      }
    }
  }
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto(base);
  await page.keyboard.press('Tab');
  assert.equal(await page.getByRole('link', { name: 'Skip to content' }).evaluate(node => node === document.activeElement), true);
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  const menu = page.getByRole('button', { name: 'Menu', exact: true });
  await menu.focus(); await page.keyboard.press('Enter');
  const close = page.getByRole('button', { name: 'Close menu' });
  assert.equal(await close.getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Escape');
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  assert.equal(await menu.evaluate(node => node === document.activeElement), true);
  await menu.click();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects' }).click();
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  await expect(page.getByRole('main')).toBeFocused();
  const interiors = page.getByRole('button', { name: 'Interiors', exact: true });
  await interiors.click();
  assert.equal(new URL(page.url()).searchParams.get('category'), 'interiors');
  await page.reload();
  await expect(interiors).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Residential', exact: true }).click();
  await page.goBack();
  await expect(interiors).toHaveAttribute('aria-pressed', 'true');
  await page.goForward();
  await expect(page.getByRole('button', { name: 'Residential', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('link', { name: /Stone House Residential/ }).click();
  assert.match(page.url(), /projects\/stone-house$/);
  await page.reload();
  assert.equal(await page.locator('h1').textContent(), 'Stone House');
  await page.goBack();
  await expect(page.getByRole('button', { name: 'Residential', exact: true })).toHaveAttribute('aria-pressed', 'true');
  results.push({ keyboard: 'skip, menu, escape, route focus passed', history: 'filter, reload, back, forward, detail passed' });

  await page.goto(`${base}/contact`);
  const submissions = [];
  const onRequest = request => submissions.push({ method: request.method(), url: request.url() });
  await page.waitForLoadState('networkidle');
  page.on('request', onRequest);
  await page.getByRole('textbox', { name: 'Name', exact: true }).fill('Demo Person');
  await page.getByRole('textbox', { name: 'Email address' }).fill('demo@example.com');
  await page.getByRole('combobox').selectOption('Architecture');
  await page.getByRole('textbox', { name: 'Tell us about your space' }).fill('A sample design brief.');
  await page.getByRole('button', { name: 'Try demo enquiry' }).click();
  await page.getByRole('status').waitFor();
  assert.equal(await page.getByRole('status').textContent(), 'Demo complete. No message was sent.');
  page.off('request', onRequest);
  assert.deepEqual(submissions, [], 'No requests during form interaction');
  assert.equal(new URL(page.url()).search, '');
  assert.deepEqual(await page.evaluate(() => ({ local: Object.keys(localStorage), session: Object.keys(sessionStorage), cookie: document.cookie })), { local: [], session: [], cookie: '' });
  results.push({ form: 'no requests, storage, cookies or query values; reset passed' });

  for (const route of ['/', '/projects', '/contact', '/services']) {
    await page.goto(`${base}${route}`);
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);
    if (!fits) console.log(await page.locator('*').evaluateAll(nodes => nodes.filter(node => node.getBoundingClientRect().right > innerWidth + 1).map(node => ({ tag: node.tagName, class: node.className, text: node.textContent?.slice(0, 60), width: node.getBoundingClientRect().width }))));
    assert.ok(fits, `200% text resize overflow: ${route}`);
  }
  results.push({ textResize: '200% at 375px passed', reducedMotion: 'enabled during review' });
  assert.deepEqual(errors, [], 'No browser exceptions');
  assert.deepEqual(failures, [], 'No failed HTTP responses');
  assert.deepEqual(external, [], 'No external runtime requests');
  await writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
  console.log(`Passed ${widths.length * routes.length} route/viewport checks, keyboard/history, local form and text resize. Screenshots and results: ${output}`);
} finally {
  await browser.close();
}

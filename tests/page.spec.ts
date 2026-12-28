import { test, expect, type Page } from '@playwright/test';

async function scrollThrough(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= height; y += 500) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
    await page.waitForTimeout(40);
  }
}

test('mostra o nome e as três galerias completas', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Maria Clara Pellegrini');
  await expect(page.locator('#posts button[data-media]')).toHaveCount(3);
  await expect(page.locator('#videos button[data-media]')).toHaveCount(4);
  await expect(page.locator('#maquiagem button[data-media]')).toHaveCount(5);
});

test('"Ver projetos" leva à seção de posts', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Ver projetos' }).click();
  await expect(page.locator('#posts h2')).toBeInViewport();
});

test('só mostra contatos que existem de verdade', async ({ page }) => {
  await page.goto('/');
  const { contact } = await import('../src/data/portfolio');
  await expect(page.locator('footer a[href*="wa.me"]')).toHaveCount(contact.whatsapp.trim() ? 1 : 0);
  await expect(page.locator('footer a[href*="instagram.com"]')).toHaveCount(contact.instagram.trim() ? 1 : 0);
  await expect(page.locator('footer a[href^="mailto:"]')).toHaveCount(contact.email.trim() ? 1 : 0);
});

for (const width of [320, 768, 1440]) {
  test(`em ${width}px não rola para o lado e não corta nenhuma mídia`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await scrollThrough(page);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);

    const images = page.locator('button[data-media] img');
    await expect(images).toHaveCount(12);
    for (const img of await images.all()) {
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
      const { shown, natural } = await img.evaluate((el: HTMLImageElement) => ({
        shown: el.clientWidth / el.clientHeight,
        natural: el.naturalWidth / el.naturalHeight,
      }));
      expect(Math.abs(shown - natural)).toBeLessThan(0.02);
    }
  });
}

test('não baixa vídeo nem gera erro só de percorrer a página', async ({ page }) => {
  const videos: string[] = [];
  const errors: string[] = [];
  page.on('request', (r) => r.url().includes('.mp4') && videos.push(r.url()));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await scrollThrough(page);
  expect(videos).toEqual([]);
  expect(errors).toEqual([]);
});

for (const width of [320, 768, 1440, 1920]) {
  test(`PORTFOLIO aparece inteiro na capa em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const right = await page.locator('header p[aria-hidden] span').evaluate((el) => el.getBoundingClientRect().right);
    expect(right).toBeLessThanOrEqual(width);
    expect(right).toBeGreaterThan(width * 0.88);
  });
}

test('apresenta como marketing digital e maquiagem, nunca como designer', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('header')).toContainText('Marketing digital e maquiagem');
  await expect(page).toHaveTitle('Maria Clara Pellegrini | Marketing digital e maquiagem');
  const description = await page.locator('meta[name="description"]').getAttribute('content');
  expect(`${description} ${await page.locator('body').innerText()}`).not.toMatch(/design/i);
});

test('lista os serviços pelo nome', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('main li h3')).toHaveText(['Criação de posts', 'Vídeos e reels', 'Maquiagem']);
});

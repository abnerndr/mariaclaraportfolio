import { test, expect } from '@playwright/test';

test('clicar numa arte abre em tela cheia e o botão Fechar encerra', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-media="por-tras"]').click();
  const dialog = page.getByRole('dialog', { name: 'Por trás de cada maquiagem' });
  await expect(dialog.locator('img')).toBeVisible();
  await dialog.getByRole('button', { name: 'Fechar' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('funciona só pelo teclado e devolve o foco', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('[data-media="maquiagem-03"]');
  await card.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(card).toBeFocused();
});

test('clicar fora da mídia fecha, clicar nela não', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.locator('[data-media="dia-do-maquiador"]').click();
  await page.getByRole('dialog').locator('img').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.mouse.click(60, 500);
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('vídeo abre com controles e deixa de existir ao fechar', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-media="festival-de-bolo"]').click();
  const video = page.locator('dialog video');
  await expect(video).toHaveAttribute('src', '/portfolio/videos/festival-de-bolo.mp4');
  await expect(video).toHaveAttribute('controls', '');
  await page.keyboard.press('Escape');
  await expect(page.locator('video')).toHaveCount(0);
});

for (const [name, viewport] of Object.entries({
  'celular deitado': { width: 844, height: 390 },
  'celular em pé': { width: 390, height: 844 },
})) {
  for (const id of ['dia-do-maquiador', 'combo-formandas']) {
    test(`${id} cabe inteiro na tela com ${name}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto('/');
      await page.locator(`[data-media="${id}"]`).click();
      await expect(page.locator('dialog :is(img, video)')).toBeInViewport({ ratio: 1 });
    });
  }
}

test('o contorno de foco é visível sobre fundo preto', async ({ page }) => {
  await page.goto('/');
  const outline = (el: Element) => getComputedStyle(el).outlineColor;
  const card = page.locator('[data-media="por-tras"]');
  await page.getByRole('link', { name: 'Ver projetos' }).focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(card).toBeFocused();
  expect(await card.evaluate(outline)).toBe('rgb(255, 255, 255)');

  await page.locator('[data-media="festival-de-bolo"]').focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(page.locator('dialog video')).toBeFocused();
  expect(await page.locator('dialog video').evaluate(outline)).toBe('rgb(255, 255, 255)');
});

test('a tela cheia explica o objetivo da peça', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-media="dia-do-maquiador"]').click();
  await expect(page.getByRole('dialog')).toContainText('Post de data comemorativa');
});

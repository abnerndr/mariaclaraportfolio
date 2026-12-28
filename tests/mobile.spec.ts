import { test, expect } from '@playwright/test';

for (const [width, height] of [[568, 320], [667, 375], [844, 390], [768, 1024]]) {
  test(`capa em ${width}x${height} mostra o rosto ao lado do nome, sem sobrepor`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const photo = (await page.locator('header img').boundingBox())!;
    // Foto mais alta que larga: o recorte pega o rosto, não só a testa.
    expect(photo.height).toBeGreaterThan(photo.width);
    const textRight = await page.locator('h1').evaluate((el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return range.getBoundingClientRect().right;
    });
    expect(textRight).toBeLessThanOrEqual(photo.x);

    const word = (await page.locator('header p[aria-hidden]').boundingBox())!;
    const button = (await page.getByRole('link', { name: 'Ver projetos' }).boundingBox())!;
    expect(button.y + button.height).toBeLessThanOrEqual(word.y);
  });
}

test.describe('celular em pé', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('cada post ocupa a largura da tela para o texto ser legível', async ({ page }) => {
    await page.goto('/');
    for (const card of await page.locator('#posts button[data-media]').all()) {
      expect((await card.boundingBox())!.width).toBeGreaterThan(340);
    }
  });

  test('o botão de play não cobre a capa do vídeo', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('[data-media="festival-de-bolo"]');
    const play = (await card.locator('span').boundingBox())!;
    expect(play.width / (await card.boundingBox())!.width).toBeLessThan(0.2);
  });

  test('a descrição aparece inteira na tela cheia', async ({ page }) => {
    await page.goto('/');
    for (const id of ['festival-de-bolo', 'por-tras', 'maquiei-uma-maquiadora']) {
      await page.locator(`[data-media="${id}"]`).click();
      const cut = await page.locator('dialog p').nth(1).evaluate(
        (el) => el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight,
      );
      expect(cut).toBe(false);
      await expect(page.locator('dialog :is(img, video)')).toBeInViewport({ ratio: 1 });
      await page.getByRole('button', { name: 'Fechar' }).click();
    }
  });
});

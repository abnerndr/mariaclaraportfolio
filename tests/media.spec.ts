import { test, expect } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import sharp from 'sharp';

const out = (p: string) => `public/portfolio/${p}`;

const images: Record<string, string> = {
  'retratos/capa.jpg': 'eu.jpeg',
  'retratos/sobre.jpg': 'eu2.jpeg',
  'design/privilegio.jpg': 'imagem-capa-1.jpeg',
  'design/por-tras.jpg': 'imagem-capa-2.jpeg',
  'design/dia-do-maquiador.jpg': 'imagem-capa-3.jpeg',
  'maquiagem/01.jpg': 'modelo1.jpeg',
  'maquiagem/02.jpg': 'modelo2.jpeg',
  'maquiagem/03.jpg': 'modelo3.jpeg',
  'maquiagem/04.jpg': 'modelo4.jpeg',
  'maquiagem/05.jpg': 'modelo-5.jpeg',
};
const videos = ['passo-a-passo', 'combo-formandas', 'festival-de-bolo', 'maquiei-uma-maquiadora'];

for (const [file, original] of Object.entries(images)) {
  test(`${file} mantém a proporção do original e não carrega metadados`, async () => {
    const source = `originais/imagens/${original}`;
    expect(existsSync(out(file))).toBe(true);
    const web = await sharp(out(file)).metadata();
    expect(web.exif).toBeUndefined();
    expect(Math.max(web.width, web.height)).toBeLessThanOrEqual(2000);

    // Os originais ficam fora do git; num clone novo só dá para checar a versão web.
    if (!existsSync(source)) return;
    const src = await sharp(source).metadata();
    expect(Math.abs(web.width / web.height - src.width / src.height)).toBeLessThan(0.01);
  });
}

for (const name of videos) {
  test(`${name}.mp4 toca em qualquer navegador e começa sem baixar tudo`, () => {
    expect(existsSync(out(`videos/${name}.mp4`))).toBe(true);
    expect(existsSync(out(`videos/${name}.jpg`))).toBe(true);
    const mp4 = readFileSync(out(`videos/${name}.mp4`));
    expect(mp4.includes('avc1')).toBe(true);
    expect(mp4.includes('hvc1')).toBe(false);
    expect(mp4.indexOf('moov')).toBeLessThan(mp4.indexOf('mdat'));
    expect(mp4.length).toBeLessThan(22 * 1024 * 1024);
  });
}

// O Safari só toca vídeo se o servidor responder pedidos parciais com 206.
test.describe('entrega de vídeo por partes', () => {
  const url = '/portfolio/videos/festival-de-bolo.mp4';
  const file = readFileSync(out('videos/festival-de-bolo.mp4'));
  const size = file.length;

  for (const [range, start, end] of [
    ['bytes=0-1', 0, 1],
    ['bytes=0-', 0, size - 1],
    ['bytes=1000000-1200000', 1_000_000, 1_200_000],
    [`bytes=${size - 300}-`, size - 300, size - 1],
    ['bytes=-500', size - 500, size - 1],
    [`bytes=${size - 10}-${size + 999}`, size - 10, size - 1],
  ] as const) {
    test(range, async ({ request }) => {
      const res = await request.get(url, { headers: { Range: range } });
      expect(res.status()).toBe(206);
      expect(res.headers()['content-range']).toBe(`bytes ${start}-${end}/${size}`);
      expect(res.headers()['content-type']).toBe('video/mp4');
      expect((await res.body()).equals(file.subarray(start, end + 1))).toBe(true);
    });
  }

  test('trecho além do fim é recusado', async ({ request }) => {
    const res = await request.get(url, { headers: { Range: `bytes=${size}-` } });
    expect(res.status()).toBe(416);
    expect(res.headers()['content-range']).toBe(`bytes */${size}`);
  });

  test('sem Range vem o arquivo inteiro', async ({ request }) => {
    const res = await request.get(url);
    expect(res.status()).toBe(200);
    expect((await res.body()).equals(file)).toBe(true);
  });
});

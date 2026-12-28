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

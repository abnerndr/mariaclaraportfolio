import { test, expect } from '@playwright/test';
import { existsSync } from 'node:fs';
import sharp from 'sharp';
import { contactLinks } from '../src/lib/contact';
import { designItems, makeupItems, videoItems } from '../src/data/portfolio';

const none = { whatsapp: '', instagram: '', email: '' };
const hrefs = (c: Partial<typeof none>) => contactLinks({ ...none, ...c }).map((l) => l.href);

test('sem contato preenchido não há links', () => {
  expect(contactLinks(none)).toEqual([]);
  expect(contactLinks({ whatsapp: '  ', instagram: ' ', email: ' ' })).toEqual([]);
});

test('WhatsApp aceita número com máscara, com ou sem código do país', () => {
  expect(hrefs({ whatsapp: '(16) 99999-0000' })).toEqual(['https://wa.me/5516999990000']);
  expect(hrefs({ whatsapp: '+55 16 99999-0000' })).toEqual(['https://wa.me/5516999990000']);
});

test('WhatsApp com DDD 55 ainda recebe o código do país', () => {
  expect(hrefs({ whatsapp: '(55) 99999-0000' })).toEqual(['https://wa.me/5555999990000']);
});

test('Instagram aceita @perfil e e-mail vira mailto', () => {
  expect(hrefs({ instagram: '@maria' })).toEqual(['https://instagram.com/maria']);
  expect(hrefs({ email: ' oi@exemplo.com ' })).toEqual(['mailto:oi@exemplo.com']);
});

test('aceita endereço completo do Instagram e do WhatsApp', () => {
  expect(hrefs({ instagram: 'https://www.instagram.com/maria/?hl=pt' })).toEqual(['https://instagram.com/maria']);
  expect(hrefs({ instagram: 'instagram.com/maria' })).toEqual(['https://instagram.com/maria']);
  expect(hrefs({ whatsapp: 'https://wa.me/5516999990000' })).toEqual(['https://wa.me/5516999990000']);
});

test('WhatsApp ignora o zero do DDD e esconde número sem DDD', () => {
  expect(hrefs({ whatsapp: '(016) 99999-0000' })).toEqual(['https://wa.me/5516999990000']);
  expect(hrefs({ whatsapp: '99999-0000' })).toEqual([]);
});

for (const item of [...designItems, ...videoItems, ...makeupItems]) {
  test(`${item.id} aponta para arquivos reais com as dimensões certas`, async () => {
    expect(existsSync(`public${item.src}`)).toBe(true);
    const still = item.type === 'video' ? item.poster! : item.src;
    const { width, height } = await sharp(`public${still}`).metadata();
    expect({ width: item.width, height: item.height }).toEqual({ width, height });
  });
}

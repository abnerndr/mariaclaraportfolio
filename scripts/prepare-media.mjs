// Gera as versões para web em public/portfolio a partir de originais/imagens e originais/videos.
import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync } from 'node:fs';
import { dirname } from 'node:path';
import ffmpeg from 'ffmpeg-static';
import sharp from 'sharp';

const OUT = 'public/portfolio';
const IMAGES = 'originais/imagens';
const VIDEOS = 'originais/videos';

const images = {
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

const copy = ['-c', 'copy'];
const toH264 = [
  '-vf', 'scale=720:-2', '-c:v', 'libx264', '-crf', '23', '-preset', 'slow',
  '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k',
];

// posterAt: segundo do vídeo usado como capa
const videos = [
  { name: 'passo-a-passo', from: 'video1.mp4', posterAt: 118, codec: copy },
  { name: 'combo-formandas', from: 'video2.mp4', posterAt: 41, codec: toH264 }, // original em HEVC
  { name: 'festival-de-bolo', from: 'video3.mp4', posterAt: 1, codec: copy },
  { name: 'maquiei-uma-maquiadora', from: 'video4.mp4', posterAt: 1, codec: copy },
];

const target = (file) => {
  const path = `${OUT}/${file}`;
  mkdirSync(dirname(path), { recursive: true });
  return path;
};
const report = (path) => console.log(path, `${(statSync(path).size / 1024).toFixed(0)} KB`);
const run = (...args) => execFileSync(ffmpeg, ['-v', 'error', '-y', ...args], { stdio: 'inherit' });

for (const [file, original] of Object.entries(images)) {
  const path = target(file);
  await sharp(`${IMAGES}/${original}`)
    .rotate() // aplica a orientação EXIF antes de descartar os metadados
    .resize(2000, 2000, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(path);
  report(path);
}

for (const { name, from, posterAt, codec } of videos) {
  const mp4 = target(`videos/${name}.mp4`);
  run('-i', `${VIDEOS}/${from}`, '-map', '0:v:0', '-map', '0:a:0', ...codec, '-map_metadata', '-1', '-movflags', '+faststart', mp4);
  report(mp4);
  const poster = target(`videos/${name}.jpg`);
  run('-ss', String(posterAt), '-i', `${VIDEOS}/${from}`, '-frames:v', '1', '-vf', "scale='min(720,iw)':-2", '-q:v', '3', poster);
  report(poster);
}

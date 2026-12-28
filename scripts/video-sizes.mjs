// Lista o tamanho de cada vídeo para o Worker. Roda sozinho antes de cada `wrangler dev` e `wrangler deploy`.
import { readdirSync, statSync, writeFileSync } from 'node:fs';

const dir = 'public/portfolio/videos';
const sizes = Object.fromEntries(
  readdirSync(dir)
    .filter((name) => name.endsWith('.mp4'))
    .sort()
    .map((name) => [`/portfolio/videos/${name}`, statSync(`${dir}/${name}`).size]),
);
writeFileSync('worker/video-sizes.json', `${JSON.stringify(sizes, null, 2)}\n`);

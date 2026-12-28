import type { NextConfig } from 'next';

const config: NextConfig = {
  // A página é toda estática: o build gera a pasta out/, publicada na Cloudflare.
  output: 'export',
  // Sem servidor Next.js não há otimização sob demanda; npm run media já reduz as imagens.
  images: { unoptimized: true },
};

export default config;

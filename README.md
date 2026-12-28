# Portfólio Maria Clara Pellegrini

Página única em Next.js, TypeScript e Tailwind CSS.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # versão final, como na Cloudflare
npm test         # precisa de: npx playwright install chromium
```

## Publicar

A Cloudflare publica a cada push na `master`, com `npm run build` e `npx wrangler deploy`. A configuração está em `wrangler.jsonc`. Cada arquivo pode ter no máximo 25 MB.

## Colocar os contatos

Preencha `contact` em `src/data/portfolio.ts`. Cada botão aparece no site quando o campo dele tem valor.

## Trocar textos

- Nome, frase da capa, títulos e descrições das mídias: `src/data/portfolio.ts`
- Textos das seções: `src/app/page.tsx`

## Adicionar uma arte ou vídeo

1. Coloque o original em `originais/imagens` ou `originais/videos`.
2. Inclua o arquivo em `scripts/prepare-media.mjs` e rode `npm run media`. O script reduz imagens, converte vídeos quando pedido (`toH264`) e remove metadados.
3. Adicione o item em `src/data/portfolio.ts`, com largura e altura da versão gerada em `public/portfolio`.

A pasta `originais/` fica fora do git. Guarde uma cópia deles em outro lugar.

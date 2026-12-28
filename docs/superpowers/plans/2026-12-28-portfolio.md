# Portfólio Maria Clara Pellegrini Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Portfólio de página única, pronto para rodar com as mídias existentes.

**Architecture:** Página estática no App Router. Todo o conteúdo vem de `src/data/portfolio.ts`. O único código cliente é o cartão de mídia com seu lightbox (`<dialog>` nativo).

**Tech Stack:** Next.js 16, React 19, TypeScript 5, Tailwind 4, Playwright Test (unitário e navegador), ffmpeg-static e sharp para as mídias.

**Spec:** docs/superpowers/specs/2026-12-28-portfolio-design.md

## Global Constraints
- Cores `#FF1F7D`, `#FFE6F0`, `#111111`, `#FFFFFF`; fontes Syne e Inter.
- Texto da interface em português do Brasil, sem números ou resultados inventados.
- Nenhuma mídia de galeria cortada; originais nunca modificados.
- Contato sem dado real não é renderizado.

## Review Focus
- Tela de 320px: sem rolagem horizontal (Task 3).
- Telefone digitado com máscara, `(16) 99999-0000`: link wa.me correto (Task 2).
- Uso só por teclado: Enter abre, Esc fecha, foco volta ao cartão (Task 4).
- Celular deitado: mídia inteira visível no lightbox (Task 4).
- Fechar o lightbox com vídeo tocando: o vídeo para (Task 4).

---

### Task 1: Projeto e mídias para web

**Files:**
- Create: `package.json`, `tsconfig.json`, `postcss.config.mjs`, `playwright.config.ts`, `scripts/prepare-media.mjs`
- Test: `tests/media.spec.ts`

**Interfaces:**
- Produces: `public/portfolio/{retratos,design,maquiagem}/*.jpg`, `public/portfolio/videos/*.mp4` com pôster `.jpg` de mesmo nome. Nomes: `retratos/{capa,sobre}`, `design/{privilegio,por-tras,dia-do-maquiador}`, `maquiagem/{01..05}`, `videos/{passo-a-passo,combo-formandas,festival-de-bolo,maquiei-uma-maquiadora}`.

- [ ] **Step 1:** Criar configuração e instalar dependências.
- [ ] **Step 2: Teste que falha.** Para cada saída: existe; cada JPG mantém a proporção do original (tolerância 0.01) e não tem EXIF; cada MP4 tem `avc1`, não tem `hvc1`, `moov` vem antes de `mdat` e pesa menos de 22 MB.
- [ ] **Step 3:** `npx playwright test tests/media.spec.ts` Expected: FAIL, arquivos inexistentes.
- [ ] **Step 4:** Escrever `prepare-media.mjs`: JPG com lado maior de até 2000px, qualidade 85; vídeos H.264 copiados sem recodificar; `video2` para H.264 720x1280 CRF 23; `+faststart`, `-map_metadata -1`.
- [ ] **Step 5:** `npm run media && npx playwright test tests/media.spec.ts` Expected: PASS
- [ ] **Step 6:** Commit.

### Task 2: Conteúdo e contatos

**Files:**
- Create: `src/data/portfolio.ts`, `src/lib/contact.ts`
- Test: `tests/contact.spec.ts`

**Interfaces:**
- Consumes: os caminhos da Task 1.
- Produces: `type MediaItem = { id: string; title: string; description: string; alt: string; type: 'image' | 'video'; src: string; poster?: string; width: number; height: number }`; `profile: Profile`; `designItems`, `videoItems`, `makeupItems: MediaItem[]`; `contactLinks(c: Contact): { kind: 'whatsapp' | 'instagram' | 'email'; label: string; href: string }[]` com `Contact = { whatsapp: string; instagram: string; email: string }`.

- [ ] **Step 1: Teste que falha.** Tudo vazio dá `[]`; `(16) 99999-0000` e `+55 16 99999-0000` dão `https://wa.me/5516999990000`; `@maria` dá `https://instagram.com/maria`; e-mail dá `mailto:`; campo só com espaços é ignorado; todo `src` e `poster` dos itens existe em `public/`, com `width/height` iguais aos da imagem.
- [ ] **Step 2:** `npx playwright test tests/contact.spec.ts` Expected: FAIL, módulo inexistente.
- [ ] **Step 3:** Implementar os dois arquivos. Contatos começam vazios.
- [ ] **Step 4:** Mesmo comando. Expected: PASS
- [ ] **Step 5:** Commit.

### Task 3: Página

**Files:**
- Create: `src/app/{layout.tsx,page.tsx,globals.css,icon.svg}`, `src/components/MediaCard.tsx`
- Test: `tests/page.spec.ts`

**Interfaces:**
- Consumes: Task 2.
- Produces: `MediaCard({ item, sizes }: { item: MediaItem; sizes: string })`, um `<button data-media={item.id}>` com a imagem ou o pôster.

- [ ] **Step 1: Teste que falha.** h1 "Maria Clara Pellegrini"; seções `#design` 3 cartões, `#videos` 4, `#maquiagem` 5; "Ver projetos" leva a `#design`; sem contato, nenhum link `wa.me`, `instagram.com` ou `mailto:`; em 320, 768 e 1440px sem rolagem horizontal; toda imagem de cartão com proporção exibida igual à natural (tolerância 0.02); nenhum `.mp4` baixado ao rolar a página toda; sem erro no console.
- [ ] **Step 2:** `npx playwright test tests/page.spec.ts` Expected: FAIL
- [ ] **Step 3:** Implementar a página conforme a spec.
- [ ] **Step 4:** Mesmo comando. Expected: PASS. Conferir capturas em 390 e 1440px.
- [ ] **Step 5:** Commit.

### Task 4: Tela cheia

**Files:**
- Create: `src/components/Lightbox.tsx`, `README.md`
- Modify: `src/components/MediaCard.tsx`
- Test: `tests/lightbox.spec.ts`

**Interfaces:**
- Consumes: `MediaCard`, `MediaItem`.
- Produces: `Lightbox({ item, onClose }: { item: MediaItem; onClose: () => void })`

- [ ] **Step 1: Teste que falha.** Clique na imagem abre `dialog` com o título; Enter abre, Esc fecha e o foco volta ao cartão; botão "Fechar" e clique no fundo fecham; vídeo aparece com `controls` e `src` certo, e some do DOM ao fechar; em 844x390 a mídia cabe inteira na tela.
- [ ] **Step 2:** `npx playwright test tests/lightbox.spec.ts` Expected: FAIL
- [ ] **Step 3:** Implementar com `showModal()`; montar só quando aberto.
- [ ] **Step 4:** `npm test` Expected: PASS, tudo.
- [ ] **Step 5:** README com como rodar, trocar contatos e adicionar mídias. Commit.

## Verificação final
- [ ] `npx tsc --noEmit` Expected: sem erros
- [ ] `npm run build` Expected: sucesso, rota `/` estática

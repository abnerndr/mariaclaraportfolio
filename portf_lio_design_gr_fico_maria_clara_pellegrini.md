# Prompt & Especificação: Portfólio — Maria Clara Pellegrini

> **Objetivo:** Criar um portfólio web simples, moderno e de alto impacto em **Next.js (App Router) + TypeScript + Tailwind CSS** para **Maria Clara Pellegrini**, com foco principal em **Design Gráfico** (destacando a direção de arte, identidade visual e o olhar estético refinado que ela também traz da sua atuação como maquiadora).

---

## 1. Identidade Visual & Estilo (Baseado nas Referências)

* **Vibe:** Editorial moderno, criativo, ousado e limpo (inspirado nas referências enviadas).
* **Paleta de Cores:**
  * **Rosa Vibrante (Destaque/Capa/CTAs):** `#FF1F7D` ou `#EC008C`
  * **Rosa Claro (Fundos de seção suaves):** `#FFE6F0`
  * **Preto Editorial (Textos e contraste forte):** `#111111`
  * **Branco Puro (Base/Respiro):** `#FFFFFF`
* **Tipografia (Google Fonts):**
  * **Títulos / Display:** *Syne* ou *Plus Jakarta Sans* (ExtraBold / Black), combinando texto preenchido e texto *outline* (contorno vazado), como no estilo da capa de referência.
  * **Corpo / UI:** *Inter* (Regular, Medium, SemiBold).
* **Elementos Visuais:**
  * Detalhes geométricos/linhas sutis (hachuras diagonais ou selos minimalistas estilo *hand-drawn*).
  * Bordas limpas (`rounded-2xl` ou cantos retos editoriais).
  * Foco total em não cortar artes e vídeos do Instagram.

---

## 2. Estrutura de Pastas no Next.js

Basta copiar os arquivos da pasta local (`C:\Users\abner\Downloads\mariaclaraportfolio`) para a pasta `public/portfolio/` do seu projeto:

```text
public/
└── portfolio/
    ├── capa.jpg              # Foto principal da Maria Clara (Capa / Hero)
    ├── posts/                # Imagens no formato Instagram Feed (4:5 ou 1:1)
    │   ├── arte-01.jpg
    │   ├── arte-02.jpg
    │   └── ...
    └── videos/               # Vídeos no formato Reels/Stories (9:16)
        ├── reel-01.mp4
        └── ...
```

---

## 3. Modelagem de Dados (`src/data/portfolio.ts`)

Crie esse arquivo para gerenciar facilmente todas as imagens e vídeos. Quando você tiver os nomes exatos dos arquivos, basta atualizar o array abaixo:

```typescript
export type MediaFormat = '4:5' | '1:1' | '9:16';

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Identidade Visual' | 'Social Media' | 'Editorial' | 'Motion / Reels' | 'Direção de Arte';
  type: 'image' | 'video';
  format: MediaFormat;
  src: string;
  poster?: string; // Opcional: capa do vídeo antes de dar play
  client?: string;
  metrics?: string; // Ex: "+140% de engajamento" ou "Campanha completa"
  description?: string;
}

export const profileData = {
  name: 'Maria Clara Pellegrini',
  role: 'Designer Gráfica',
  secondaryNote: 'Design Gráfico & Direção Estética | Maquiadora',
  tagline: 'Transformando ideias em identidades visuais marcantes, estratégicas e cheias de personalidade.',
  coverImage: '/portfolio/capa.jpg',
  location: 'Monte Alto, SP',
  email: 'contato@mariaclarapellegrini.com.br', // Substituir pelo real
  instagram: 'https://instagram.com/SEU_PERFIL',
  whatsapp: 'https://wa.me/5516999999999',
};

export const portfolioItems: PortfolioItem[] = [
  // Exemplos de Posts / Imagens (Formato Instagram 4:5)
  {
    id: 'art-01',
    title: 'Identidade & Social Media',
    category: 'Social Media',
    type: 'image',
    format: '4:5',
    src: '/portfolio/posts/arte-01.jpg',
    metrics: 'Design Estratégico',
    description: 'Criação de peças para posicionamento digital com foco em retenção visual.',
  },
  // Exemplos de Vídeos / Reels (Formato Vertical 9:16)
  {
    id: 'vid-01',
    title: 'Conteúdo em Movimento',
    category: 'Motion / Reels',
    type: 'video',
    format: '9:16',
    src: '/portfolio/videos/reel-01.mp4',
    metrics: 'Reels / Stories',
    description: 'Edição dinâmica e direção visual para formato vertical.',
  },
];
```

---

## 4. Arquitetura das Seções (`src/app/page.tsx`)

1. **Hero / Capa (Inspirada na referência rosa):**
   * Fundo dividido ou em rosa vibrante (`#FF1F7D`) com foto de capa (`capa.jpg`) em destaque.
   * Tipografia gigante com a palavra **`PORTFOLIO`** (misto de texto preenchido e contorno *outline*).
   * Nome: **Maria Clara Pellegrini** — *Designer Gráfica*.
   * Botão CTA simples: *"Ver Projetos"* e *"Falar no WhatsApp"*.
2. **Sobre / Posicionamento:**
   * Bloco curto em fundo branco destacando a formação e o diferencial dela: **técnica em design gráfico e comunicação visual**, somada ao olhar apurado para cores, proporção e estética vindo também da sua experiência como maquiadora.
3. **Galeria de Projetos (Suporte nativo para Instagram):**
   * Filtro simples por categoria (`Todos`, `Social Media`, `Identidade Visual`, `Motion / Reels`).
   * **Regra de CSS obrigatória para não cortar o conteúdo:**
     * Imagens `4:5` -> `aspect-[4/5] object-cover`
     * Imagens `1:1` -> `aspect-square object-cover`
     * Vídeos `9:16` -> `aspect-[9/16] object-cover` com `controls playsInline preload="metadata"`
   * **Masonry ou Grid Responsivo:**
     * Seção de **Artes & Posts (`4:5`)**: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`
     * Seção de **Reels & Vídeos (`9:16`)**: `grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5`
   * **Lightbox / Modal:** Ao clicar em qualquer arte ou vídeo, abrir em tela cheia para visualização detalhada.
4. **Destaques / Resultados:**
   * 3 ou 4 cards minimalistas com borda preta/rosa destacando a qualidade da entrega (ex: *Design Estratégico*, *Foco em Conversão*, *Identidade Consistente*).
5. **Rodapé / Contato:**
   * Faixa rosa ou gradiente com links diretos para Instagram, WhatsApp e E-mail.

---

## 5. Prompt Pronto para Gerar o Código (Cursor / IA)

> Copie e cole o texto abaixo no seu editor com IA após colar os arquivos em `public/portfolio/`:

```text
Crie um portfólio simples, moderno e responsivo em Next.js (App Router), TypeScript e Tailwind CSS para a designer gráfica Maria Clara Pellegrini, usando os dados de `src/data/portfolio.ts`.

Diretrizes de design:
- Paleta: Rosa vibrante (#FF1F7D), rosa claro (#FFE6F0), preto (#111111) e branco (#FFFFFF).
- Estilo editorial inspirado em portfólios criativos modernos, com tipografia grande na capa (misto de texto sólido e outline vazado com a palavra PORTFOLIO).
- Foto de capa em destaque no Hero ao lado/atrás do título.
- Foco total em Design Gráfico (mencione a atuação como maquiadora apenas como um diferencial complementar de olhar estético e harmonia de cores).
- Crie duas seções visuais bem organizadas para respeitar os formatos do Instagram sem cortar nada:
  1. Grid de Artes/Posts usando aspect-[4/5].
  2. Grid de Vídeos/Reels usando aspect-[9/16] com tag <video controls playsInline preload="metadata">.
- Inclua um modal/lightbox simples para abrir as imagens e vídeos em tamanho maior ao clicar.
- Adicione uma seção curta de contato no rodapé com botões para WhatsApp e Instagram.
```
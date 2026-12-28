import type { Contact } from '@/lib/contact';

export type MediaItem = {
  id: string;
  title: string;
  description: string;
  /** Descrição da imagem para leitores de tela. */
  alt: string;
  type: 'image' | 'video';
  src: string;
  /** Capa do vídeo. Obrigatória quando type é 'video'. */
  poster?: string;
  /** Dimensões da imagem (ou da capa do vídeo), em pixels. */
  width: number;
  height: number;
};

/** Preencha para os botões aparecerem no site. Campo vazio = botão escondido. */
export const contact: Contact = {
  whatsapp: '', // ex.: '(16) 99999-9999'
  instagram: '', // ex.: '@perfil'
  email: '',
};

export const profile = {
  name: 'Maria Clara Pellegrini',
  role: 'Marketing digital e maquiagem',
  tagline:
    'Posts e vídeos que mostram o melhor da sua marca e aproximam você do cliente.',
  location: 'Monte Alto, SP',
};

export const designItems: MediaItem[] = [
  {
    id: 'dia-do-maquiador',
    title: 'Dia do Maquiador',
    description: 'Post de data comemorativa para marca de maquiagem.',
    alt: 'Post “Dia do maquiador, 13 de outubro”: lettering em tons nude com um pote de blush no lugar de uma letra, ao lado de uma mulher segurando pincéis.',
    type: 'image',
    src: '/portfolio/design/dia-do-maquiador.jpg',
    width: 1080,
    height: 1350,
  },
  {
    id: 'por-tras',
    title: 'Por trás de cada maquiagem',
    description: 'Post que conta o valor da maquiagem além da técnica.',
    alt: 'Post com três closes de olhos maquiados empilhados e a frase “Por trás de cada maquiagem, existe uma mulher, uma história e um momento especial”.',
    type: 'image',
    src: '/portfolio/design/por-tras.jpg',
    width: 1080,
    height: 1350,
  },
  {
    id: 'privilegio',
    title: 'Que privilégio é fazer o que amo',
    description: 'Post de marca que aproxima o público de quem faz.',
    alt: 'Post com a frase “Que privilégio é fazer o que amo e fazer parte de tantas histórias!” e o logotipo Maria Clara Makeup sobre um retrato emoldurado por folhas.',
    type: 'image',
    src: '/portfolio/design/privilegio.jpg',
    width: 1080,
    height: 1350,
  },
];

export const videoItems: MediaItem[] = [
  {
    id: 'combo-formandas',
    title: 'Combo para formandas',
    description: 'Campanha de formatura com maquiagem e fotos.',
    alt: 'Duas mulheres sorrindo, uma delas com câmera na mão, com o texto “fotos grátis”.',
    type: 'video',
    src: '/portfolio/videos/combo-formandas.mp4',
    poster: '/portfolio/videos/combo-formandas.jpg',
    width: 720,
    height: 1280,
  },
  {
    id: 'festival-de-bolo',
    title: 'Festival de bolo',
    description: 'Divulgação para confeitaria, com convite para pedir pelo WhatsApp.',
    alt: 'Mulher na cozinha falando para a câmera, com o texto “Se você gosta de bolo, me escuta”.',
    type: 'video',
    src: '/portfolio/videos/festival-de-bolo.mp4',
    poster: '/portfolio/videos/festival-de-bolo.jpg',
    width: 478,
    height: 850,
  },
  {
    id: 'maquiei-uma-maquiadora',
    title: 'Maquiei uma maquiadora',
    description: 'Bastidores de um atendimento, do começo ao resultado.',
    alt: 'Mulher ruiva rindo na cadeira de maquiagem, com o texto “Maquiei uma maquiadora”.',
    type: 'video',
    src: '/portfolio/videos/maquiei-uma-maquiadora.mp4',
    poster: '/portfolio/videos/maquiei-uma-maquiadora.jpg',
    width: 478,
    height: 850,
  },
  {
    id: 'passo-a-passo',
    title: 'Passo a passo de maquiagem',
    description: 'Tutorial da preparação da pele ao resultado.',
    alt: 'Mulher de cabelo escuro e batom vermelho mostrando a maquiagem pronta.',
    type: 'video',
    src: '/portfolio/videos/passo-a-passo.mp4',
    poster: '/portfolio/videos/passo-a-passo.jpg',
    width: 478,
    height: 850,
  },
];

const makeup = (
  id: string,
  title: string,
  alt: string,
  width: number,
  height: number,
): MediaItem => ({
  id: `maquiagem-${id}`,
  title,
  description: '',
  alt,
  type: 'image',
  src: `/portfolio/maquiagem/${id}.jpg`,
  width,
  height,
});

export const makeupItems: MediaItem[] = [
  makeup('01', 'Pele iluminada e lábios terracota', 'Close de mulher ruiva sorrindo, com pele iluminada e batom terracota.', 1500, 2000),
  makeup('02', 'Delineado suave', 'Mulher ruiva sorrindo com a mão no cabelo, delineado suave e batom terracota.', 804, 1428),
  makeup('03', 'Sombra lilás e blush marcado', 'Mulher de olhos fechados mostrando sombra lilás esfumada e blush marcado.', 1200, 1600),
  makeup('04', 'Olhos marcados e lábios nude', 'Mulher loira com olhos bem marcados, pele iluminada e lábios nude.', 789, 1600),
  makeup('05', 'Batom vermelho clássico', 'Mulher de cabelo escuro com batom vermelho segurando um celular com a própria foto.', 900, 1600),
];

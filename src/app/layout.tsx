import type { Metadata, Viewport } from 'next';
import { Inter, Syne } from 'next/font/google';
import './globals.css';

const syne = Syne({ subsets: ['latin'], weight: '800', variable: '--font-syne' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Maria Clara Pellegrini | Designer gráfica',
  description:
    'Portfólio de Maria Clara Pellegrini, designer gráfica em Monte Alto, SP: posts, vídeos para redes sociais e direção estética.',
};

export const viewport: Viewport = { themeColor: '#FF1F7D' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${syne.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

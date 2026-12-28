import type { Metadata, Viewport } from 'next';
import { Inter, Syne } from 'next/font/google';
import './globals.css';

const syne = Syne({ subsets: ['latin'], weight: '800', variable: '--font-syne' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Maria Clara Pellegrini | Marketing digital e maquiagem',
  description:
    'Portfólio de Maria Clara Pellegrini, marketing digital e maquiagem em Monte Alto, SP: posts e vídeos para redes sociais e trabalhos de maquiagem.',
};

export const viewport: Viewport = { themeColor: '#FF1F7D' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${syne.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

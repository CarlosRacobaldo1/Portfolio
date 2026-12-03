import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Carlos Racobaldo • portfolio',
  description:
    'Carlos Racobaldo, desenvolvedor Full-Stack e engenheiro de computação. Conheça minhas competências, trajetória e trabalhos em desenvolvimento web e inteligência artificial.',
  icons: { icon: '/logoV3.svg' },
};

export const viewport: Viewport = { themeColor: '#101310' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

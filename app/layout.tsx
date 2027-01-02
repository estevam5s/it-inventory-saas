import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';

import ChatwootLoader from "./ChatwootLoader";
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://inventarioti.com.br'),
  title: {
    default: 'InventárioTI — Controle de Inventário de TI para Empresas',
    template: '%s | InventárioTI',
  },
  description:
    'Plataforma SaaS completa para gestão e controle de ativos de TI. Cadastre computadores, notebooks, servidores, licenças, periféricos e muito mais. Ideal para empresas, MSPs e departamentos de TI.',
  keywords: [
    'inventário de TI',
    'controle de ativos',
    'gestão de TI',
    'ITAM',
    'asset management',
    'helpdesk',
    'MSP',
    'licenças de software',
    'patrimônio de TI',
  ],
  authors: [{ name: 'InventárioTI' }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://inventarioti.com.br',
    siteName: 'InventárioTI',
    title: 'InventárioTI — Controle de Inventário de TI para Empresas',
    description:
      'Plataforma SaaS completa para gestão e controle de ativos de TI. Controle tudo em um só lugar.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InventárioTI — Controle de Inventário de TI',
    description:
      'Gestão completa de ativos de TI para empresas. Comece grátis.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        <link rel="canonical" href="https://inventarioti.com.br" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'InventárioTI',
              applicationCategory: 'BusinessApplication',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'BRL',
              },
              description:
                'Plataforma SaaS para controle e gestão de inventário de TI.',
            }),
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
              <ChatwootLoader />
      </body>
    </html>
  );
}

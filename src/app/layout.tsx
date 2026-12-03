import type { Metadata } from 'next';
import { Raleway, Roboto } from 'next/font/google';

import './globals.css';
import Footer from '@/components/Footer/Footer';

const roboto = Roboto({
  variable: '--font-roboto',
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '700'],
  display: 'swap',
});

const raleway = Raleway({
  variable: '--font-raleway',
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'LUNAR — Астрологічні консультації',
    template: '%s | LUNAR',
  },
  description:
    'Астрологічні консультації, аналіз натальної карти та прогнози для важливих етапів життя.',
  openGraph: {
    title: 'LUNAR — Астрологія та самопізнання',
    description: 'Відкрийте нові можливості через астрологію.',
    locale: 'uk_UA',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" className={`${roboto.variable} ${raleway.variable}`}>
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}

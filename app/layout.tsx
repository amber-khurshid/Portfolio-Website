import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Amber Khurshid – AI Engineer Portfolio',
  description:
    'BS in AI from FAST NUCES. Hands-on experience in Generative AI, machine learning, computer vision, and explainable AI. Open to opportunities.',
  metadataBase: new URL('https://amberkhurshid.github.io'),
  openGraph: {
    title: 'Amber Khurshid – AI Engineer Portfolio',
    description: 'AI Engineer portfolio built with Next.js and Tailwind CSS.',
    url: 'https://amberkhurshid.github.io/amber-portfolio',
    siteName: 'Amber Khurshid Portfolio',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} bg-background text-foreground antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

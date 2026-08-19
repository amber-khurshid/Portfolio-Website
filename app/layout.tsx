import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

export const metadata: Metadata = {
  title: 'Amber Khurshid - AI Engineer Portfolio',
  description: 'A modern, responsive portfolio website showcasing AI, machine learning, and computer vision expertise.',
  metadataBase: new URL('https://amberkhurshid.github.io'),
  openGraph: {
    title: 'Amber Khurshid - AI Engineer Portfolio',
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
      <body className={`${geistSans.variable} ${geistMono.variable} bg-background text-foreground antialiased`}>
        {children}
      </body>
    </html>
  );
}

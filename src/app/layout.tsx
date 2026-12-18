import React from 'react';
import { Analytics } from '@vercel/analytics/next';
import localFont from 'next/font/local';

import type { Metadata, Viewport } from 'next';

import './globals.css';

import { FloatingNavbar, Footer, Providers, ScrollToSection } from '@/components';
import { site } from '@/constants';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});
const description =
  'Ahmed Amr is a backend-focused software engineer in Cairo who designs APIs, data models and the infrastructure underneath them, with TypeScript, NestJS and PostgreSQL. Teaching Assistant at the German University in Cairo.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Ahmed Amr · Backend Engineer',
  description,
  openGraph: {
    title: 'Ahmed Amr · Backend Engineer',
    description,
    url: site.url,
    siteName: 'Ahmed Amr',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Ahmed Amr · Backend Engineer',
    description,
  },
};

export const viewport: Viewport = {
  themeColor: '#0b0c0f',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} bg-canvas font-sans text-fg antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-signal-fill focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <Providers>
          <ScrollToSection />
          <FloatingNavbar />
          {children}
          <Footer />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}

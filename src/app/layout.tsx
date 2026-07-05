import React from 'react';
import localFont from 'next/font/local';

import type { Metadata } from 'next';

import './globals.css';

import { ThemeProvider } from 'next-themes';

import { FloatingNavbar, Footer, ToastProvider } from '@/components';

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

export const metadata: Metadata = {
  title: 'Ahmed Amr | Software Engineer',
  description:
    'Portfolio for Ahmed Amr, a backend-focused full-stack software engineer working with TypeScript, NestJS, Next.js, databases, and production infrastructure.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black-100`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <ToastProvider>
            <FloatingNavbar />
            {children}
            <Footer />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

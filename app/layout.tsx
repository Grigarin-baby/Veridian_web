'use client';

import { useEffect, useState } from 'react';
import { Marcellus, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import './style.scss';
import Loading from './components/commons/Loading';
import { LanguageProvider } from './context/LanguageContext';

const marcellus = Marcellus({ 
  weight: '400',
  subsets: ['latin'], 
  variable: '--font-marcellus' 
});
const plusJakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  variable: '--font-plus-jakarta'
});

// Metadata needs to be in a separate layout file since 'use client' is used here
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time (you can remove this in production)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <html lang="en" className={`scroll-smooth ${marcellus.variable} ${plusJakarta.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="color-scheme" content="light only" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className={`${marcellus.className} antialiased`}>
        <LanguageProvider>
          {isLoading && <Loading />}
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}

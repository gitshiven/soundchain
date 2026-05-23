import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { MobileGate } from './components/MobileGate';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SoundChain',
  description: 'Decentralized music collaboration on Solana',
  icons: {
    icon: '/soundchain-icon.svg',
    apple: '/soundchain-icon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <Providers>
          <MobileGate>
            {children}
          </MobileGate>
        </Providers>
      </body>
    </html>
  );
}

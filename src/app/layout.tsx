import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'Prakash Electrical & Industrial Supplies',
    template: '%s | Prakash Electrical',
  },
  description:
    'Complete electrical and industrial supply under one roof at Narol Chokdi, Ahmedabad. Premium lighting, wires, cables, MCBs, switches, industrial motors and more.',
  keywords: [
    'electrical supplies',
    'industrial supplies',
    'Prakash Electrical Ahmedabad',
    'Narol Chokdi electrical store',
    'LED lights',
    'electrical wholesale',
    'MCB',
    'cables',
    'wires',
    'lighting',
    'industrial motors',
    'distribution boards',
    'switches',
    'sockets',
  ],
  icons: {
    icon: '/images/logo-mark.svg',
    shortcut: '/images/logo-mark.svg',
    apple: '/images/logo-mark.svg',
  },
  openGraph: {
    title: 'Prakash Electrical & Industrial Supplies',
    description:
      'Complete electrical and industrial supply under one roof. Opp. Narol BRTS Bus Station, Narol Chokdi, Ahmedabad.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2c6040',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#f4f7f5] text-[#1e2620] antialiased">
        {children}
      </body>
    </html>
  );
}

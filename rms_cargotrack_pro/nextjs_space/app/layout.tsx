
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: 'RMS CargoTrack Pro v6.0 - Smart Cargo Tracking System',
  description: 'Professional real-time cargo tracking system with interactive maps, detailed analytics, and comprehensive shipment monitoring.',
  keywords: 'cargo tracking, logistics, shipment, real-time tracking, supply chain, delivery tracking',
  authors: [{ name: 'RMS Logistics Solutions' }],
  creator: 'RMS Logistics Solutions',
  publisher: 'RMS CargoTrack Pro',
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'RMS CargoTrack Pro v6.0 - Smart Cargo Tracking System',
    description: 'Professional real-time cargo tracking system with interactive maps and comprehensive shipment monitoring.',
    url: '/',
    siteName: 'RMS CargoTrack Pro',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'RMS CargoTrack Pro - Professional Cargo Tracking System',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RMS CargoTrack Pro v6.0 - Smart Cargo Tracking System',
    description: 'Professional real-time cargo tracking system with interactive maps and comprehensive shipment monitoring.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-token',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-orange-50">
            {children}
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

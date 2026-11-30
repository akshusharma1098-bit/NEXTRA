import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { AppProvider } from '@/lib/context/AppContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MobileTabBar } from '@/components/layout/MobileTabBar';
import { ToastContainer } from '@/components/ui/ToastContainer';
import { JudgeDemoOverlay } from '@/components/demo/JudgeDemoOverlay';

export const metadata: Metadata = {
  title: 'NEXTRA — Smarter Routes. A Better Kota.',
  description:
    'AI-powered smart public-bus platform for Kota, Rajasthan. Predict crowd levels, compare smarter routes, and book seats with QR passes.',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#0B1B2E',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          crossOrigin=""
        />
      </head>
      <body className="min-h-screen flex flex-col bg-cream dark:bg-navy text-navy dark:text-cream antialiased font-body transition-colors duration-200">
        <AppProvider>
          <Navbar />
          <ToastContainer />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileTabBar />
          <JudgeDemoOverlay />
        </AppProvider>
      </body>
    </html>
  );
}

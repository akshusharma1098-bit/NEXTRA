import React from 'react';
import Link from 'next/link';
import { Bus, Map, Compass, Clock, CalendarCheck, Shield, Globe, Home, Search } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';
import FeedbackForm from '@/components/FeedbackForm';
import { useRouter } from 'next/router';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { locale, toggleLocale } = useLocale();
  const router = useRouter();
  const t = (en: string, hi: string) => (locale === 'en' ? en : hi);

  const navLinks = [
    { href: '/', label: t('Home', 'होम'), icon: Home },
    { href: '/dashboard', label: t('Route Finder', 'मार्ग खोजें'), icon: Compass },
    { href: '/live', label: t('Live Map', 'लाइव मैप'), icon: Map },
    { href: '/predict', label: t('Predict', 'अनुमान'), icon: Clock },
    { href: '/buses', label: t('Buses', 'बसें'), icon: Bus },
    { href: '/stop-search', label: t('Stops', 'स्टॉप'), icon: Search },
    { href: '/timetable', label: t('Timetable', 'समय सारणी'), icon: Clock },
    { href: '/bookings', label: t('Bookings', 'बुकिंग'), icon: CalendarCheck },
    { href: '/admin', label: t('Admin', 'एडमिन'), icon: Shield },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-coolGray text-gray-900">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-cyan">
            <span className="w-8 h-8 rounded-lg bg-cyan text-white flex items-center justify-center text-sm font-bold">
              N
            </span>
            NEXTRA
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => {
              const active = router.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                    active
                      ? 'bg-cyan/10 text-cyan font-semibold'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleLocale}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 transition"
            >
              <Globe size={15} className="text-cyan" />
              {locale === 'en' ? 'हिंदी' : 'EN'}
            </button>
            <FeedbackForm />
          </div>
        </div>
      </header>

      <main className="flex-1 container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-28 lg:pb-16">{children}</main>

      <footer className="hidden lg:block py-5 text-center text-sm text-gray-500 border-t border-gray-200 bg-white">
        © {new Date().getFullYear()} NEXTRA — AI-Powered Smart Mobility (Prototype Demo Data)
      </footer>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-gray-200 flex justify-around py-2 px-1">
        {navLinks.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const active = router.pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[11px] font-medium ${
                active ? 'text-cyan' : 'text-gray-500'
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  Bus,
  ChevronDown,
  Compass,
  Clock,
  Globe,
  Info,
  LayoutDashboard,
  MapPin,
  Moon,
  Play,
  ShieldCheck,
  Sun,
  Ticket,
  TrendingUp,
  User,
  Menu,
  X,
} from 'lucide-react';
import { useApp } from '@/lib/context/AppContext';
import { NextraLogo } from '@/components/ui/NextraLogo';
import { cn } from '@/lib/utils/cn';

export function Navbar() {
  const pathname = usePathname();
  const { locale, toggleLocale, theme, toggleTheme, t, startDemo, user } = useApp();
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryLinks = [
    { href: '/', label: t.nav.home, icon: Compass },
    { href: '/dashboard', label: t.nav.routeFinder, icon: LayoutDashboard },
    { href: '/live', label: t.nav.liveMap, icon: MapPin },
    { href: '/predict', label: t.nav.predict, icon: TrendingUp },
    { href: '/buses', label: t.nav.book, icon: Bus },
  ];

  const moreLinks = [
    { href: '/stop-search', label: t.nav.stops, icon: MapPin },
    { href: '/timetable', label: t.nav.timetable, icon: Clock },
    { href: '/bookings', label: t.nav.myBookings, icon: Ticket },
    { href: '/admin', label: t.nav.admin, icon: ShieldCheck },
    { href: '/about', label: t.nav.about, icon: Info },
    { href: user.isLoggedIn ? '/profile' : '/login', label: t.nav.profile, icon: User },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-navy/10 dark:border-slate-800 bg-white/95 dark:bg-navy/95 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Official Updated NEXTRA Brand Logo */}
        <Link href="/" className="hover:opacity-95 transition-opacity" aria-label="NEXTRA Home">
          <NextraLogo variant="compact" darkBg={theme === 'dark'} />
        </Link>

        {/* Desktop Primary Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {primaryLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-3.5 py-2 rounded-xl text-sm font-semibold transition-all',
                  active
                    ? 'bg-navy text-white dark:bg-orange dark:text-navy shadow-sm'
                    : 'text-gray-700 dark:text-gray-200 hover:bg-cream dark:hover:bg-slate-800'
                )}
              >
                {item.label}
              </Link>
            );
          })}

          {/* More Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              onClick={() => setMoreOpen((o) => !o)}
              aria-expanded={moreOpen}
              className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-cream dark:hover:bg-slate-800 transition-colors"
            >
              <span>{t.nav.more}</span>
              <ChevronDown className="h-4 w-4" />
            </button>

            {moreOpen && (
              <div className="absolute right-0 mt-1 w-56 rounded-2xl bg-white dark:bg-slate-900 p-2 shadow-xl border border-gray-100 dark:border-slate-700">
                {moreLinks.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                      className={cn(
                        'flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors',
                        active
                          ? 'bg-orange/15 text-navy dark:text-orange font-semibold'
                          : 'text-gray-700 dark:text-gray-200 hover:bg-cream dark:hover:bg-slate-800'
                      )}
                    >
                      <Icon className="h-4 w-4 text-teal" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={startDemo}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-orange px-3.5 py-2 text-xs font-bold text-navy shadow-sm hover:bg-orange-light transition-all hover:scale-105"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>{t.common.startDemo}</span>
          </button>

          <button
            onClick={toggleLocale}
            aria-label="Toggle language between English and Hindi"
            className="inline-flex items-center gap-1 rounded-xl border border-gray-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-navy dark:text-cream hover:bg-cream dark:hover:bg-slate-800 transition-colors"
          >
            <Globe className="h-3.5 w-3.5 text-teal" />
            <span>{locale === 'en' ? 'हिंदी' : 'EN'}</span>
          </button>

          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-gray-200 dark:border-slate-700 text-navy dark:text-orange hover:bg-cream dark:hover:bg-slate-800 transition-colors"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle mobile menu"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 dark:border-slate-700 text-navy dark:text-cream"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 dark:border-slate-800 bg-white dark:bg-navy px-4 py-3 space-y-1">
          {[...primaryLinks, ...moreLinks].map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium',
                  active
                    ? 'bg-navy text-white dark:bg-orange dark:text-navy'
                    : 'text-gray-700 dark:text-gray-200 hover:bg-cream dark:hover:bg-slate-800'
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              startDemo();
            }}
            className="w-full mt-2 flex items-center justify-center gap-2 rounded-xl bg-orange py-2.5 text-sm font-bold text-navy"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>{t.common.startDemo}</span>
          </button>
        </div>
      )}
    </header>
  );
}

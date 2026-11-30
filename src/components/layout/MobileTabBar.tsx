'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Route, MapPin, Ticket, User } from 'lucide-react';
import { useApp } from '@/lib/context/AppContext';
import { cn } from '@/lib/utils/cn';

export function MobileTabBar() {
  const pathname = usePathname();
  const { locale, user } = useApp();

  const tabs = [
    { href: '/', label: locale === 'hi' ? 'होम' : 'Home', icon: Home },
    { href: '/dashboard', label: locale === 'hi' ? 'रूट्स' : 'Routes', icon: Route },
    { href: '/live', label: locale === 'hi' ? 'लाइव' : 'Live', icon: MapPin },
    { href: '/bookings', label: locale === 'hi' ? 'टिकट' : 'My Tickets', icon: Ticket },
    {
      href: user.isLoggedIn ? '/profile' : '/login',
      label: locale === 'hi' ? 'प्रोफ़ाइल' : 'Profile',
      icon: User,
    },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-0 right-0 z-40 flex lg:hidden items-center justify-around border-t border-gray-200 dark:border-slate-800 bg-white/95 dark:bg-navy/95 backdrop-blur-md py-1.5 px-2 safe-area-pb"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              'flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[11px] font-medium transition-colors',
              active
                ? 'text-orange font-bold'
                : 'text-gray-500 dark:text-gray-400 hover:text-navy dark:hover:text-cream'
            )}
          >
            <Icon className={cn('h-5 w-5', active && 'stroke-[2.5]')} />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

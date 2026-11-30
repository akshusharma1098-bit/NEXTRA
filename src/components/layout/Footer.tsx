'use client';

import Link from 'next/link';
import { MapPin, ShieldCheck } from 'lucide-react';
import { KotaSkyline } from '@/components/ui/KotaSkyline';
import { NextraLogo } from '@/components/ui/NextraLogo';
import { useApp } from '@/lib/context/AppContext';

export function Footer() {
  const { locale } = useApp();

  return (
    <footer className="relative mt-20 bg-navy text-cream overflow-hidden pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <NextraLogo variant="full" />
            <p className="text-sm text-gray-300 max-w-md">
              {locale === 'hi'
                ? 'कोटा, राजस्थान के लिए AI-संचालित स्मार्ट बस मोबिलिटी प्लेटफ़ॉर्म। भविष्यवाणी करें, भीड़ से बचें, और स्मार्ट यात्रा करें।'
                : 'AI-powered smart public-bus mobility prototype for Kota, Rajasthan. Predict crowd surges, compare smarter routes, and board with QR passes.'}
            </p>
            <p className="text-xs text-orange-light font-medium">
              Akshita Sharma • Prem Shankar • Prince Mehra — Department of CSI, University of Kota
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-orange mb-3 text-sm uppercase tracking-wider">
              {locale === 'hi' ? 'मुख्य स्क्रीन' : 'Explore App'}
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/dashboard" className="hover:text-orange transition-colors">Route Finder</Link></li>
              <li><Link href="/live" className="hover:text-orange transition-colors">Live Kota Map</Link></li>
              <li><Link href="/predict" className="hover:text-orange transition-colors">Crowd Prediction</Link></li>
              <li><Link href="/buses" className="hover:text-orange transition-colors">Buses & Seat Booking</Link></li>
              <li><Link href="/timetable" className="hover:text-orange transition-colors">Offline Timetable (PWA)</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-orange mb-3 text-sm uppercase tracking-wider">
              {locale === 'hi' ? 'अन्य' : 'Platform'}
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/stop-search" className="hover:text-orange transition-colors flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />Nearby Stops</Link></li>
              <li><Link href="/bookings" className="hover:text-orange transition-colors">My QR Tickets</Link></li>
              <li><Link href="/admin" className="hover:text-orange transition-colors flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5" />Operator Admin</Link></li>
              <li><Link href="/about" className="hover:text-orange transition-colors">About & Pitch Deck</Link></li>
              <li><Link href="/login" className="hover:text-orange transition-colors">OTP Login / Profile</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <span>© 2026 NEXTRA • University of Kota Prototype.</span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-orange-light font-medium">
            Demo data / Simulated — No real payments or live GPS feeds
          </span>
        </div>
      </div>

      <KotaSkyline className="text-cream" />
    </footer>
  );
}

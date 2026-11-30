'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import {
  Bus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Navigation,
  Sparkles,
} from 'lucide-react';
import { NextraLogo } from '@/components/ui/NextraLogo';

const SCREENS = [
  { id: 1, short: 'Splash', title: '1. Splash Screen', link: '/login' },
  { id: 2, short: 'Onboard', title: '2. Onboarding', link: '/about' },
  { id: 3, short: 'Login', title: '3. Login / Sign Up', link: '/login' },
  { id: 4, short: 'Dashboard', title: '4. Home Dashboard', link: '/dashboard' },
  { id: 5, short: 'Stops', title: '5. Choose Your Stops', link: '/stop-search' },
  { id: 6, short: 'Compare', title: '6. Route Comparison', link: '/dashboard' },
  { id: 7, short: 'Live Map', title: '7. Live Bus Tracking', link: '/live' },
  { id: 8, short: 'QR Pass', title: '8. Booking & QR Ticket', link: '/booking' },
  { id: 9, short: 'Bookings', title: '9. My Bookings', link: '/bookings' },
  { id: 10, short: 'Profile', title: '10. Profile', link: '/profile' },
];

export function PhoneShowcase() {
  const [activeScreen, setActiveScreen] = useState(3);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveScreen((prev) => (prev + 1) % SCREENS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const current = SCREENS[activeScreen];

  return (
    <div className="flex flex-col items-center w-full">
      {/* Phone Frame */}
      <div
        onMouseEnter={() => setAutoPlay(false)}
        onMouseLeave={() => setAutoPlay(true)}
        className="relative w-[290px] sm:w-[310px] rounded-[2.6rem] border-[8px] border-navy bg-white dark:bg-slate-900 shadow-2xl overflow-hidden ring-4 ring-orange/25"
      >
        {/* Status Bar / Notch */}
        <div className="flex items-center justify-between px-5 pt-2.5 pb-1.5 bg-navy text-white text-[10px] font-semibold">
          <span>9:41</span>
          <div className="h-3.5 w-16 rounded-full bg-black/70" />
          <span>5G • 92%</span>
        </div>

        {/* Screen Content */}
        <div className="h-[430px] overflow-hidden relative bg-cream dark:bg-slate-950">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.25 }}
              className="h-full p-4 flex flex-col justify-between"
            >
              {current.id === 1 && (
                <div className="h-full -m-4 bg-gradient-to-b from-navy to-navy-light text-white flex flex-col items-center justify-center p-6 text-center">
                  <div className="rounded-2xl bg-[#FFF9EC] p-3 shadow-lg mb-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/nextra-logo.jpg" alt="NEXTRA Logo" className="h-20 w-auto object-contain rounded-xl" />
                  </div>
                  <p className="text-xs text-orange-light mt-1">Predict. Avoid the Crowd. Move Smarter.</p>
                  <div className="mt-8 h-6 w-6 rounded-full border-2 border-orange border-t-transparent animate-spin" />
                </div>
              )}

              {current.id === 2 && (
                <div className="h-full flex flex-col justify-between text-center py-2">
                  <div className="rounded-2xl bg-gradient-to-br from-navy-light/15 to-teal/15 p-5 flex flex-col items-center">
                    <NextraLogo variant="compact" className="mb-2" />
                    <span className="text-[11px] font-semibold text-teal bg-teal/10 px-2.5 py-0.5 rounded-full">
                      Kota Smart Transit
                    </span>
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-navy dark:text-cream">
                      Travel Smarter with NEXTRA.
                    </h4>
                    <p className="text-xs text-gray-600 dark:text-gray-300 mt-1.5">
                      Compare crowd levels, predict bus surges 15–30 min ahead, and reserve seats instantly.
                    </p>
                  </div>
                  <Link
                    href="/dashboard"
                    className="w-full rounded-xl bg-orange py-2.5 text-xs font-bold text-navy shadow"
                  >
                    Get Started →
                  </Link>
                </div>
              )}

              {current.id === 3 && (
                <div className="h-full flex flex-col justify-center space-y-3">
                  <div className="flex flex-col items-center text-center">
                    <NextraLogo variant="compact" />
                    <p className="text-xs text-gray-500 mt-2">Login / Sign Up</p>
                  </div>
                  <div className="rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs text-gray-500">
                    🇮🇳 +91 98765 43210
                  </div>
                  <Link
                    href="/login"
                    className="w-full text-center rounded-xl bg-navy text-white py-2.5 text-xs font-bold"
                  >
                    Get OTP (123456) →
                  </Link>
                  <div className="text-center text-[10px] text-gray-400">or Continue with Google</div>
                </div>
              )}

              {current.id === 4 && (
                <div className="space-y-3">
                  <div className="rounded-2xl bg-gradient-to-r from-navy to-navy-light text-white p-3">
                    <p className="text-[10px] text-orange-light">Kota, Rajasthan</p>
                    <p className="font-display font-bold text-sm">Hello, Traveller!</p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-800 p-2.5 border border-gray-100 dark:border-slate-700 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-400">From:</span>
                      <span className="font-semibold">Talwandi</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">To:</span>
                      <span className="font-semibold">Kota Junction</span>
                    </div>
                  </div>
                  <Link
                    href="/dashboard"
                    className="block w-full text-center rounded-xl bg-orange py-2 text-xs font-bold text-navy"
                  >
                    Find Best Route →
                  </Link>
                  <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 p-2.5 text-[11px]">
                    <div className="font-bold text-navy dark:text-cream">Live Bus Availability</div>
                    <div className="text-emerald-700 dark:text-emerald-300">92% Buses On Time • EV-01 (22%)</div>
                  </div>
                </div>
              )}

              {current.id === 5 && (
                <div className="space-y-2.5">
                  <div className="rounded-xl bg-white dark:bg-slate-800 border px-3 py-2 text-xs text-gray-500 flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-orange" />
                    <span>Search From / To Location</span>
                  </div>
                  <div className="h-24 rounded-xl bg-gradient-to-br from-teal/20 to-navy-light/20 relative flex items-center justify-center">
                    <Navigation className="h-6 w-6 text-navy-light dark:text-orange animate-pulse" />
                    <span className="text-[10px] font-bold ml-1.5">Kota 11 Stops Grid</span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <p className="font-bold text-[11px] text-gray-500">Popular Stops</p>
                    {['Talwandi', 'Kota Junction', 'Aerodrome Circle', 'City Mall'].map((s) => (
                      <div key={s} className="flex items-center gap-2 rounded-lg bg-white dark:bg-slate-800 px-2.5 py-1.5 border border-gray-100 dark:border-slate-700">
                        <MapPin className="h-3 w-3 text-teal" />
                        <span>{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {current.id === 6 && (
                <div className="space-y-2">
                  <p className="font-bold text-xs text-navy dark:text-cream">Available Routes (Talwandi → Junction)</p>
                  <div className="rounded-xl border-2 border-orange bg-white dark:bg-slate-800 p-2.5 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-bold">22 min • 6.4 km</span>
                      <span className="rounded-full bg-orange px-2 py-0.5 text-[10px] font-bold text-navy">Best Route</span>
                    </div>
                    <div className="flex justify-between mt-1 text-[11px]">
                      <span className="text-emerald-600 font-semibold">● Less Crowded (22%)</span>
                      <span className="font-bold">₹20</span>
                    </div>
                  </div>
                  <div className="rounded-xl border bg-white dark:bg-slate-800 p-2.5 text-xs opacity-85">
                    <div className="flex justify-between">
                      <span className="font-semibold">28 min • 7.1 km</span>
                      <span className="font-bold">₹21</span>
                    </div>
                    <div className="text-[11px] text-amber-600">● Moderate Crowd (44%)</div>
                  </div>
                  <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-2 text-[11px] text-emerald-700 dark:text-emerald-300 font-medium">
                    Live Traffic: Smooth Flow
                  </div>
                </div>
              )}

              {current.id === 7 && (
                <div className="space-y-2.5">
                  <div className="h-44 rounded-xl bg-gradient-to-br from-sky-100 to-emerald-50 dark:from-slate-800 dark:to-slate-900 relative overflow-hidden border p-3 flex flex-col justify-between">
                    <span className="text-[10px] font-bold bg-white/90 dark:bg-slate-800 px-2 py-0.5 rounded-full w-fit">
                      Live Kota Map (Simulated)
                    </span>
                    <motion.div
                      animate={{ x: [0, 75, 130, 40, 0], y: [0, -18, 12, 22, 0] }}
                      transition={{ duration: 7, repeat: Infinity }}
                      className="h-7 w-7 rounded-full bg-navy text-orange flex items-center justify-center shadow-lg"
                    >
                      <Bus className="h-4 w-4" />
                    </motion.div>
                    <div className="text-[10px] text-teal font-semibold">4 buses active • EV-01, EV-07, EV-12, DL-04</div>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-800 p-3 border text-xs space-y-1">
                    <div className="flex justify-between font-bold">
                      <span>EV-01 • RJ-20-EV-0101</span>
                      <span className="text-teal">1.2 km</span>
                    </div>
                    <div className="text-base font-bold text-navy dark:text-orange">Arriving in 3 min</div>
                    <div className="text-[11px] text-emerald-600 font-semibold">Crowd Status: Low (22%) • 12 seats free</div>
                  </div>
                </div>
              )}

              {current.id === 8 && (
                <div className="text-center space-y-2.5 py-1">
                  <div className="mx-auto h-9 w-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-navy dark:text-cream">Booking Confirmed!</h4>
                    <p className="text-[11px] text-gray-500">Talwandi → Kota Junction • Seat A12</p>
                  </div>
                  <div className="mx-auto w-fit rounded-xl bg-white p-2 border shadow-sm">
                    <QRCodeSVG value="NEXTRA|EV-01|A12|Talwandi-KotaJunction|SIMULATED" size={92} />
                  </div>
                  <div className="text-xs font-bold text-navy dark:text-orange">Total Fare: ₹20 (Demo)</div>
                  <Link href="/booking" className="block w-full rounded-xl bg-navy text-white py-2 text-xs font-bold">
                    Try Real Seat Picker →
                  </Link>
                </div>
              )}

              {current.id === 9 && (
                <div className="space-y-2.5">
                  <h4 className="font-bold text-sm">My Bookings</h4>
                  <div className="grid grid-cols-2 rounded-xl bg-gray-100 dark:bg-slate-800 p-1 text-[11px] font-semibold text-center">
                    <span className="rounded-lg bg-white dark:bg-slate-700 py-1">Upcoming (1)</span>
                    <span className="py-1 text-gray-500">Past (1)</span>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-800 border p-3 text-xs space-y-1.5">
                    <div className="font-bold">Talwandi → Kota Junction</div>
                    <div className="text-[11px] text-gray-500">Seat: A12 • EV-01 • Confirmed</div>
                    <div className="flex gap-2 pt-1">
                      <Link href="/bookings" className="flex-1 text-center rounded-lg bg-navy text-white py-1 text-[11px] font-semibold">
                        View Ticket
                      </Link>
                      <span className="rounded-lg border px-2 py-1 text-[11px] text-red-500">Cancel</span>
                    </div>
                  </div>
                </div>
              )}

              {current.id === 10 && (
                <div className="space-y-2.5">
                  <div className="rounded-2xl bg-navy text-white p-3.5 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-orange text-navy font-bold flex items-center justify-center">
                      SK
                    </div>
                    <div>
                      <div className="font-bold text-sm">Santosh Kumar</div>
                      <div className="text-[11px] text-gray-300">+91 98765 43210</div>
                    </div>
                  </div>
                  {['Saved Locations', 'Travel History', 'Notifications', 'Settings & Offline'].map((item) => (
                    <Link
                      key={item}
                      href="/profile"
                      className="flex items-center justify-between rounded-xl bg-white dark:bg-slate-800 border px-3 py-2 text-xs font-medium"
                    >
                      <span>{item}</span>
                      <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
                    </Link>
                  ))}
                </div>
              )}

              {/* Phone Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-slate-800 text-[10px] text-gray-400">
                <span className="flex items-center gap-1 font-semibold text-navy-light dark:text-orange">
                  <Sparkles className="h-3 w-3" /> {current.title}
                </span>
                <Link href={current.link} className="font-bold text-teal hover:underline">
                  Open Full Page →
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Clear Clickable Screen Pills */}
      <div className="mt-4 flex flex-col items-center gap-2.5 w-full max-w-md">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setAutoPlay(false);
              setActiveScreen((p) => (p - 1 + SCREENS.length) % SCREENS.length);
            }}
            aria-label="Previous app screen"
            className="rounded-full bg-white text-navy p-1.5 shadow hover:bg-orange transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-xs font-bold text-cream min-w-[185px] text-center">
            {current.title} ({activeScreen + 1}/10)
          </span>
          <button
            onClick={() => {
              setAutoPlay(false);
              setActiveScreen((p) => (p + 1) % SCREENS.length);
            }}
            aria-label="Next app screen"
            className="rounded-full bg-white text-navy p-1.5 shadow hover:bg-orange transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-1.5">
          {SCREENS.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => {
                setAutoPlay(false);
                setActiveScreen(idx);
              }}
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold transition-all ${
                idx === activeScreen
                  ? 'bg-orange text-navy shadow'
                  : 'bg-white/10 text-gray-200 hover:bg-white/20'
              }`}
            >
              {idx + 1}. {s.short}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

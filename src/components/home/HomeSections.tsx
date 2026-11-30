'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeftRight,
  ArrowRight,
  Brain,
  Bus,
  Calendar,
  Check,
  Clock,
  CreditCard,
  Database,
  Map,
  MapPin,
  Minus,
  Play,
  QrCode,
  Radio,
  Rocket,
  Route,
  Search,
  ShieldCheck,
  TrendingUp,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import { PhoneShowcase } from '@/components/home/PhoneShowcase';
import { SimulatedBanner } from '@/components/ui/SimulatedBanner';
import { KotaSkyline } from '@/components/ui/KotaSkyline';
import { CrowdBadge } from '@/components/ui/CrowdBadge';
import { NextraLogo } from '@/components/ui/NextraLogo';
import { stops } from '@/lib/data/stops';
import { buses } from '@/lib/data/buses';
import { useApp } from '@/lib/context/AppContext';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.45 },
};

export function HomeLanding() {
  const router = useRouter();
  const { locale, t, startDemo } = useApp();

  const [quickFrom, setQuickFrom] = useState('talwandi');
  const [quickTo, setQuickTo] = useState('kota-junction');

  const handleQuickPlan = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/dashboard?from=${quickFrom}&to=${quickTo}&time=morning`);
  };

  const problems = [
    { icon: Users, title: 'Crowded Buses', desc: 'You find out a bus is packed only when it arrives at your stop.' },
    { icon: Clock, title: 'Long Waits', desc: 'Uncertain arrival times leave students waiting at coaching stops.' },
    { icon: AlertCircle, title: 'Traffic Delays', desc: 'Slow arterial roads near Aerodrome Circle & Gumanpura upset plans.' },
    { icon: Route, title: 'Route Confusion', desc: 'Hard to compare time, transfers, and crowd across bus lines.' },
    { icon: CreditCard, title: 'No Sure Seat', desc: 'No simple way to reserve a seat before boarding.' },
    { icon: WifiOff, title: 'Weak Internet', desc: 'Schedules disappear when cellular signal drops.' },
  ];

  const features = [
    { icon: Route, title: 'AI Route Intelligence', desc: 'Compares time, crowd, traffic, and transfers clearly.', href: '/dashboard', bg: 'bg-navy-light' },
    { icon: Map, title: 'Live Crowd & Bus Map', desc: 'Moving buses, traffic colours, and rider crowd reports.', href: '/live', bg: 'bg-navy' },
    { icon: TrendingUp, title: 'Crowd Prediction', desc: 'Looks 15–30 minutes ahead so you beat the rush.', href: '/predict', bg: 'bg-navy' },
    { icon: QrCode, title: 'Smart Seat & QR Booking', desc: 'Pick your exact seat, reserve, and get a QR gate pass.', href: '/buses', bg: 'bg-navy-light' },
    { icon: Search, title: 'Nearby Stop Search', desc: 'Find the nearest Kota stop and arriving buses instantly.', href: '/stop-search', bg: 'bg-navy-light' },
    { icon: Calendar, title: 'Offline Timetable', desc: 'Kota bus schedules accessible even without internet (PWA).', href: '/timetable', bg: 'bg-navy' },
  ];

  const pipelineSteps = [
    { step: '1. Stop', desc: 'Choose your location', icon: MapPin, color: 'bg-orange/20 text-orange' },
    { step: '2. Time', desc: 'Morning, evening or late', icon: Clock, color: 'bg-orange text-navy' },
    { step: '3. Signals', desc: 'Time, traffic & patterns', icon: Database, color: 'bg-navy-light text-white' },
    { step: '4. Forecast', desc: 'Now, +15 & +30 min', icon: TrendingUp, color: 'bg-teal text-white' },
    { step: '5. Decide', desc: 'Pick a calmer trip', icon: Bus, color: 'bg-navy-light text-white' },
    { step: '6. Report', desc: 'Riders share live status', icon: Radio, color: 'bg-navy text-white' },
  ];

  const roadmap = [
    { phase: 'BUILT', title: 'Prototype', desc: 'Routes, map, booking, offline timetable', icon: Check, color: 'bg-orange text-navy' },
    { phase: 'NEXT', title: 'ML Model', desc: 'FastAPI + scikit-learn forecasts', icon: Brain, color: 'bg-navy-light text-white' },
    { phase: 'PHASE 3', title: 'Live Data', desc: 'Real bus GPS feeds', icon: Radio, color: 'bg-teal text-white' },
    { phase: 'PHASE 4', title: 'Real Booking', desc: 'Payments & operator tie-ups', icon: CreditCard, color: 'bg-navy-light text-white' },
    { phase: 'PHASE 5', title: 'Expansion', desc: 'More routes & more cities', icon: Rocket, color: 'bg-navy text-white' },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* 1. HERO SECTION — Immediate Clarity + Quick Trip Planner + Official Logo */}
      <section className="relative bg-gradient-to-br from-navy via-navy to-navy-light text-cream pt-10 pb-14 lg:py-16 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Hero Left */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-5 text-center lg:text-left"
            >
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                <NextraLogo variant="full" />
                <div className="flex flex-col items-center lg:items-start gap-1">
                  <span className="rounded-full bg-white/10 border border-white/15 px-3 py-0.5 text-[11px] font-semibold text-orange-light">
                    {t.hero.badge}
                  </span>
                  <SimulatedBanner className="bg-orange/20 border-orange/50 text-orange-light" />
                </div>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-black leading-tight text-white">
                {locale === 'hi'
                  ? 'कोटा की स्मार्ट बस यात्रा — भीड़ जानें, सही सीट पाएं।'
                  : 'Know Bus Crowds Before You Step Out in Kota.'}
              </h1>

              <p className="text-sm sm:text-base text-gray-200 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {t.hero.subtitle}
              </p>

              {/* Instant Quick Trip Planner Right Inside Hero (Super Understandable!) */}
              <form
                onSubmit={handleQuickPlan}
                className="rounded-2xl bg-white text-navy p-3 sm:p-4 shadow-2xl border-2 border-orange/60 max-w-2xl mx-auto lg:mx-0"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-teal mb-2 text-left">
                  ⚡ Quick Trip Planner — Try It Now
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                  <div className="sm:col-span-4">
                    <label htmlFor="hero-from" className="sr-only">From Stop</label>
                    <select
                      id="hero-from"
                      value={quickFrom}
                      onChange={(e) => setQuickFrom(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-cream px-3 py-2.5 text-xs font-bold text-navy"
                    >
                      {stops.map((s) => (
                        <option key={s.id} value={s.id}>From: {s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-1 flex justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        setQuickFrom(quickTo);
                        setQuickTo(quickFrom);
                      }}
                      aria-label="Swap stops"
                      className="h-8 w-8 rounded-full bg-orange/20 text-navy hover:bg-orange flex items-center justify-center transition-colors"
                    >
                      <ArrowLeftRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="sm:col-span-4">
                    <label htmlFor="hero-to" className="sr-only">To Stop</label>
                    <select
                      id="hero-to"
                      value={quickTo}
                      onChange={(e) => setQuickTo(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-cream px-3 py-2.5 text-xs font-bold text-navy"
                    >
                      {stops.map((s) => (
                        <option key={s.id} value={s.id}>To: {s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-3">
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-orange hover:bg-orange-light text-navy font-bold py-2.5 px-3 text-xs shadow transition-colors flex items-center justify-center gap-1"
                    >
                      <span>{t.hero.ctaRoute}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </form>

              {/* Secondary CTA + Clear Crowd Color Key */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <button
                  onClick={startDemo}
                  className="inline-flex items-center gap-2 rounded-2xl bg-teal px-5 py-2.5 text-sm font-bold text-white shadow-lg hover:bg-teal-light transition-all"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>{t.hero.ctaDemo} (2-Min Tour)</span>
                </button>
                <div className="flex items-center gap-3 text-xs text-gray-200 bg-white/10 rounded-2xl px-3.5 py-2">
                  <span className="font-semibold text-orange-light">Crowd Guide:</span>
                  <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> Low</span>
                  <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Moderate</span>
                  <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-red-400" /> High</span>
                </div>
              </div>

              {/* Stats Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { val: '11', label: t.hero.statStops, href: '/stop-search' },
                  { val: '4', label: t.hero.statBuses, href: '/buses' },
                  { val: '92%', label: t.hero.statOnTime, href: '/live' },
                  { val: '6', label: t.hero.statFeatures, href: '#features' },
                ].map((s) => (
                  <Link
                    key={s.label}
                    href={s.href}
                    className="rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 p-3 text-center transition-colors"
                  >
                    <div className="font-display text-2xl font-black text-orange">{s.val}</div>
                    <div className="text-[11px] text-gray-200 mt-0.5">{s.label}</div>
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Interactive 10-Screen App Mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5 flex flex-col items-center"
            >
              <PhoneShowcase />
            </motion.div>
          </div>
        </div>

        <KotaSkyline className="mt-4 text-cream" />
      </section>

      {/* 2. "SEE IT WORKING" INTERACTIVE 3-CARD PROTOTYPE STRIP (Slide 7) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="rounded-3xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xl border border-gray-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal">Interactive Preview</span>
              <h2 className="font-display text-2xl sm:text-3xl font-black mt-0.5">See NEXTRA Working in 3 Simple Actions</h2>
            </div>
            <SimulatedBanner />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Find a route */}
            <div className="rounded-2xl bg-cream dark:bg-slate-800 p-5 border border-gray-200 dark:border-slate-700 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="h-7 w-7 rounded-full bg-navy text-orange font-bold text-xs flex items-center justify-center">1</span>
                  <h3 className="font-display font-bold text-lg">Find a Route</h3>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="rounded-xl bg-white dark:bg-slate-900 px-3 py-2 border font-semibold">
                    <span className="text-orange mr-2">From:</span> Talwandi
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-900 px-3 py-2 border font-semibold">
                    <span className="text-teal mr-2">To:</span> Kota Junction
                  </div>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  Best AI Route: <b>22 min • 6.4 km • ₹20</b> (Low Crowd 22%)
                </p>
              </div>
              <Link
                href="/dashboard?from=talwandi&to=kota-junction&time=morning"
                className="w-full text-center rounded-xl bg-orange py-2.5 text-xs font-bold text-navy hover:bg-orange-light shadow-sm"
              >
                Open Route Finder →
              </Link>
            </div>

            {/* Card 2: Check the crowd */}
            <div className="rounded-2xl bg-cream dark:bg-slate-800 p-5 border border-gray-200 dark:border-slate-700 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="h-7 w-7 rounded-full bg-navy text-orange font-bold text-xs flex items-center justify-center">2</span>
                  <h3 className="font-display font-bold text-lg">Check the Crowd</h3>
                </div>
                <p className="text-xs text-gray-500">Talwandi Stop (Morning Forecast)</p>
                <div className="grid grid-cols-3 gap-2 items-end h-28 pt-3 px-2 bg-white dark:bg-slate-900 rounded-xl border">
                  {[
                    { label: 'Now', pct: 22, color: 'bg-teal' },
                    { label: '+15 min', pct: 31, color: 'bg-navy-light' },
                    { label: '+30 min', pct: 47, color: 'bg-orange' },
                  ].map((bar) => (
                    <div key={bar.label} className="flex flex-col items-center gap-1 h-full justify-end pb-2">
                      <span className="text-[11px] font-bold">{bar.pct}%</span>
                      <div className={`w-8 rounded-t-lg ${bar.color}`} style={{ height: `${bar.pct + 18}%` }} />
                      <span className="text-[10px] text-gray-500">{bar.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Link
                href="/predict?stop=talwandi&period=morning"
                className="w-full text-center rounded-xl bg-navy dark:bg-teal text-white py-2.5 text-xs font-bold hover:opacity-90"
              >
                Explore 30-Min Forecast →
              </Link>
            </div>

            {/* Card 3: Book a seat */}
            <div className="rounded-2xl bg-cream dark:bg-slate-800 p-5 border border-gray-200 dark:border-slate-700 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="h-7 w-7 rounded-full bg-navy text-orange font-bold text-xs flex items-center justify-center">3</span>
                  <h3 className="font-display font-bold text-lg">Book a Seat</h3>
                </div>
                <div className="space-y-2">
                  {buses
                    .filter((b) => ['EV-01', 'EV-07', 'DL-04'].includes(b.id))
                    .map((b) => (
                      <Link
                        key={b.id}
                        href={`/booking?bus=${b.id}`}
                        className="flex items-center justify-between rounded-xl bg-white dark:bg-slate-900 px-3 py-2 border hover:border-orange transition-colors text-xs"
                      >
                        <span className="font-bold">{b.code}</span>
                        <span className="font-semibold">₹{b.demoFare}</span>
                        <span className="rounded-full bg-navy-light text-white px-2.5 py-0.5 text-[11px] font-bold">
                          {b.freeSeats} seats
                        </span>
                      </Link>
                    ))}
                </div>
              </div>
              <Link
                href="/booking"
                className="w-full text-center rounded-xl bg-teal text-white py-2.5 text-xs font-bold hover:bg-teal-light"
              >
                Pick Seat & Get QR Pass →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LIVE FLEET STATUS BAR (Instant Glance at All 4 Kota Buses) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold">Live Demo Fleet Snapshot</h2>
          <Link href="/live" className="text-xs font-bold text-teal hover:underline">
            Track All 4 Buses on Kota Map →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {buses.map((b) => (
            <Link
              key={b.id}
              href={`/booking?bus=${b.id}`}
              className="rounded-2xl bg-white dark:bg-slate-900 p-4 border border-gray-200 dark:border-slate-800 hover:border-orange transition-all shadow-sm space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-black text-base">{b.code}</span>
                <span className="font-bold text-sm text-navy dark:text-orange">₹{b.demoFare}</span>
              </div>
              <p className="text-[11px] text-gray-500 line-clamp-1">{b.routeSummary}</p>
              <div className="flex items-center justify-between pt-1">
                <CrowdBadge percent={b.crowdPercent} />
                <span className="text-xs font-bold text-teal">{b.freeSeats} seats free</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. THE PROBLEM (6 cards) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-teal">Why We Built NEXTRA</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1">The Problem in Kota Transit</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1.5">
            Waiting is guesswork — commuters have no clear view of crowd, arrival time, or best route.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {problems.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-gray-100 dark:border-slate-800 flex items-start gap-4"
              >
                <div className="h-10 w-10 rounded-xl bg-navy text-orange flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base">{p.title}</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. HOW IT WORKS + 6 CORE FEATURES */}
      <section id="features" className="bg-white dark:bg-slate-900/60 py-14 border-y border-gray-100 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-orange">All 6 Capabilities</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1">Explore Every Feature</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <Link
                    key={f.title}
                    href={f.href}
                    className={`${f.bg} text-white rounded-2xl p-6 shadow-md hover:scale-[1.02] transition-transform flex items-start gap-4`}
                  >
                    <div className="h-12 w-12 rounded-2xl bg-white text-navy flex items-center justify-center shrink-0">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg">{f.title}</h3>
                      <p className="text-xs text-gray-200 mt-1 leading-relaxed">{f.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* 6-step Prediction Pipeline */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-6">
              <h3 className="font-display text-2xl font-bold">How Prediction Works (6 Steps)</h3>
              <p className="text-xs text-gray-500 mt-1">
                Simulated locally via <code className="text-teal font-semibold">/lib/api/predict.ts</code> — ready for FastAPI + scikit-learn.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {pipelineSteps.map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.step} className="rounded-2xl bg-cream dark:bg-slate-800 p-4 text-center border border-gray-200 dark:border-slate-700">
                    <div className={`mx-auto h-10 w-10 rounded-full ${p.color} flex items-center justify-center mb-2.5 shadow-sm`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="font-display font-bold text-xs">{p.step}</div>
                    <div className="text-[11px] text-gray-600 dark:text-gray-300 mt-0.5">{p.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. COMPARISON TABLE + BUSINESS MODEL + ROADMAP + TEAM */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {/* Comparison */}
        <div>
          <h2 className="font-display text-3xl font-bold text-center mb-6">Why NEXTRA?</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b dark:border-slate-800">
                  <th className="p-4 font-display font-bold">Capability</th>
                  <th className="p-4 text-center">Printed Timetables</th>
                  <th className="p-4 text-center">Map Apps</th>
                  <th className="p-4 text-center">Ride Apps</th>
                  <th className="p-4 text-center bg-navy-light text-white font-display">NEXTRA</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-slate-800">
                {[
                  ['Local bus timings', 'yes', 'some', 'no'],
                  ['Crowd forecast (15–30 min)', 'no', 'some', 'no'],
                  ['Rider crowd reports', 'no', 'some', 'no'],
                  ['Seat booking with QR', 'no', 'some', 'some'],
                  ['Timetable works offline', 'yes', 'some', 'no'],
                ].map(([feat, printed, maps, ride]) => (
                  <tr key={feat} className="hover:bg-cream/50 dark:hover:bg-slate-800/50">
                    <td className="p-4 font-semibold">{feat}</td>
                    {[printed, maps, ride].map((val, idx) => (
                      <td key={idx} className="p-4 text-center">
                        {val === 'yes' ? (
                          <span className="inline-flex items-center gap-1 text-teal font-semibold"><Check className="h-4 w-4" /> Yes</span>
                        ) : val === 'some' ? (
                          <span className="inline-flex items-center gap-1 text-gray-500"><Minus className="h-4 w-4" /> Sometimes</span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-gray-400"><X className="h-4 w-4" /> No</span>
                        )}
                      </td>
                    ))}
                    <td className="p-4 text-center bg-orange/15 font-bold text-navy dark:text-orange">
                      <span className="inline-flex items-center gap-1"><Check className="h-4 w-4 text-teal" /> Yes</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Business Model (Proposed) */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 p-6 sm:p-8 border border-gray-200 dark:border-slate-800 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">How We Can Earn</h2>
              <p className="text-xs text-gray-500">Sustainable transit model for Kota commuters & operators</p>
            </div>
            <span className="rounded-full bg-orange px-4 py-1 text-xs font-bold text-navy uppercase">Proposed</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-cream dark:bg-slate-800 p-5 border border-gray-200 dark:border-slate-700">
              <h4 className="font-display text-lg font-bold">Free for Riders</h4>
              <p className="text-xs text-gray-600 dark:text-gray-300 mt-1.5">Route finder, live map, and offline timetable remain free for students & commuters.</p>
            </div>
            <div className="rounded-2xl bg-cream dark:bg-slate-800 p-5 border border-gray-200 dark:border-slate-700">
              <h4 className="font-display text-lg font-bold">Small Booking Fee</h4>
              <p className="text-xs text-gray-600 dark:text-gray-300 mt-1.5">Per reserved seat & QR gate pass booking.</p>
            </div>
            <div className="rounded-2xl bg-navy text-white p-5">
              <h4 className="font-display text-lg font-bold text-orange">Operator Plan</h4>
              <p className="text-xs text-gray-200 mt-1.5">Fleet analytics dashboard, occupancy insights & local coaching partnerships.</p>
            </div>
          </div>
        </div>

        {/* Roadmap */}
        <div>
          <h2 className="font-display text-3xl font-bold text-center mb-6">Product Roadmap</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {roadmap.map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.phase} className="rounded-2xl bg-white dark:bg-slate-900 p-5 border border-gray-200 dark:border-slate-700 shadow-sm">
                  <div className={`h-8 w-8 rounded-full ${r.color} flex items-center justify-center mb-2.5`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="text-[10px] font-bold tracking-wider uppercase text-orange">{r.phase}</div>
                  <h4 className="font-display font-bold text-base mt-0.5">{r.title}</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">{r.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Riders & Admins + Team */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-3xl bg-navy text-cream p-6 space-y-4">
            <h3 className="font-display text-2xl font-bold text-orange">Riders & Admins</h3>
            <p className="text-xs text-gray-200">
              Switch between the daily commuter flow and the Operator Admin telemetry console anytime.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/dashboard" className="rounded-xl bg-orange text-navy px-4 py-2 text-xs font-bold">
                Rider Route Finder
              </Link>
              <Link href="/admin" className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-4 py-2 text-xs font-bold">
                <ShieldCheck className="h-4 w-4 text-orange" /> Admin Portal
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-slate-900 p-6 border border-gray-200 dark:border-slate-800 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-widest text-teal">Department of CSI • University of Kota</div>
            <h3 className="font-display text-2xl font-bold mt-1 mb-4">Project Team</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { name: 'Akshita Sharma', role: 'AI & Architecture' },
                { name: 'Prem Shankar', role: 'Full-Stack & Maps' },
                { name: 'Prince Mehra', role: 'UI/UX & Transit' },
              ].map((m) => (
                <div key={m.name} className="rounded-2xl bg-cream dark:bg-slate-800 p-4 border border-gray-200 dark:border-slate-700 text-center">
                  <div className="font-display font-bold text-sm">{m.name}</div>
                  <div className="text-[11px] text-gray-500 mt-0.5">{m.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

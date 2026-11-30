'use client';

import Link from 'next/link';
import { Award, Brain, Bus, Play, Users } from 'lucide-react';
import { SimulatedBanner } from '@/components/ui/SimulatedBanner';
import { useApp } from '@/lib/context/AppContext';

export default function AboutPage() {
  const { startDemo } = useApp();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="text-center space-y-3">
        <SimulatedBanner />
        <h1 className="font-display text-4xl sm:text-5xl font-black">About NEXTRA</h1>
        <p className="text-lg text-navy-light dark:text-orange-light font-display italic">
          &ldquo;Smarter Routes. A Better Kota.&rdquo; — Predict. Avoid the Crowd. Move Smarter.
        </p>
      </div>

      {/* Problem & Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 border border-gray-100 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="font-display text-2xl font-bold text-navy dark:text-orange">The Challenge in Kota</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            Thousands of coaching students and daily commuters rely on Kota&apos;s city bus network across Talwandi,
            Jawahar Nagar, Kunhadi, and Kota Junction. Without crowd visibility or reliable arrival predictions, riders
            face packed buses, long waits, and weak-signal timetable confusion.
          </p>
        </div>

        <div className="rounded-2xl bg-navy text-cream p-6 shadow-md space-y-3">
          <h2 className="font-display text-2xl font-bold text-orange">Our Solution</h2>
          <p className="text-sm text-gray-200 leading-relaxed">
            NEXTRA combines AI route scoring (Time 40%, Crowd 30%, Traffic 20%, Transfers 10%), 15–30 minute crowd
            forecasting, live map tracking with rider crowd reports, seat reservation with QR gate passes, and a PWA
            offline timetable.
          </p>
        </div>
      </div>

      {/* Team */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 p-8 border border-gray-100 dark:border-slate-800 shadow-sm text-center space-y-5">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal">
          <Users className="h-4 w-4" /> Department of CSI • University of Kota
        </div>
        <h2 className="font-display text-2xl font-bold">Project Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { name: 'Akshita Sharma', focus: 'AI Prediction & System Design' },
            { name: 'Prem Shankar', focus: 'Full-Stack Web & Live Mapping' },
            { name: 'Prince Mehra', focus: 'Product Design & Transit Modeling' },
          ].map((member) => (
            <div key={member.name} className="rounded-2xl bg-cream dark:bg-slate-800 p-5 border border-gray-200 dark:border-slate-700">
              <div className="font-display font-bold text-lg">{member.name}</div>
              <div className="text-xs text-gray-500 mt-1">{member.focus}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture Readiness */}
      <div className="rounded-2xl bg-cream dark:bg-slate-800 p-6 border border-orange/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Brain className="h-6 w-6 text-teal shrink-0 mt-1" />
          <div>
            <h3 className="font-display font-bold text-lg">Ready for FastAPI + scikit-learn</h3>
            <p className="text-xs text-gray-600 dark:text-gray-300">
              Today&apos;s prototype uses deterministic simulated data in <code>/lib/data</code> and <code>/lib/api/predict.ts</code> so judges can test all 11 screens smoothly without backend latency.
            </p>
          </div>
        </div>
        <button
          onClick={startDemo}
          className="inline-flex items-center gap-2 rounded-xl bg-orange px-5 py-3 text-xs font-bold text-navy shrink-0 hover:bg-orange-light"
        >
          <Play className="h-4 w-4 fill-current" /> Run 2-Min Judge Demo
        </button>
      </div>

      <div className="text-center flex flex-wrap justify-center gap-4">
        <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-xl bg-navy text-white px-5 py-2.5 text-xs font-bold">
          <Bus className="h-4 w-4 text-orange" /> Open Route Finder
        </Link>
        <Link href="/admin" className="inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-xs font-bold">
          <Award className="h-4 w-4 text-teal" /> Admin Telemetry
        </Link>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bus, Clock, IndianRupee, MapPin, Armchair, Zap } from 'lucide-react';
import { buses } from '@/lib/data/buses';
import { CrowdBadge } from '@/components/ui/CrowdBadge';
import { SimulatedBanner } from '@/components/ui/SimulatedBanner';
import { useApp } from '@/lib/context/AppContext';

export default function BusesPage() {
  const { locale } = useApp();
  const [filter, setFilter] = useState<'all' | 'ev' | 'express'>('all');

  const filtered = buses.filter((b) => {
    if (filter === 'ev') return b.type === 'Electric AC';
    if (filter === 'express') return b.type === 'City Express';
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <SimulatedBanner className="mb-2" />
          <h1 className="font-display text-3xl sm:text-4xl font-black">
            {locale === 'hi' ? 'कोटा बसें और सीट बुकिंग' : 'Kota Buses & Seat Booking'}
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            Live demo fleet occupancy, fares, and instant seat reservation.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-white dark:bg-slate-900 p-1 border border-gray-200 dark:border-slate-700 self-start">
          {[
            { id: 'all', label: 'All (4)' },
            { id: 'ev', label: 'Electric EV (3)' },
            { id: 'express', label: 'Express (1)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as 'all' | 'ev' | 'express')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                filter === tab.id ? 'bg-navy text-white dark:bg-orange dark:text-navy' : 'text-gray-500'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((bus) => (
          <div
            key={bus.id}
            className="rounded-2xl bg-white dark:bg-slate-900 p-6 border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-teal bg-teal/10 px-2.5 py-0.5 rounded-full">
                    <Zap className="h-3 w-3" /> {bus.type} • {bus.plateNumber}
                  </span>
                  <h2 className="font-display text-xl font-bold mt-2">{bus.name}</h2>
                </div>
                <div className="text-right">
                  <div className="font-display text-2xl font-black text-navy dark:text-orange flex items-center">
                    <IndianRupee className="h-5 w-5" />
                    {bus.demoFare}
                  </div>
                  <span className="text-[11px] text-gray-400">Demo fare</span>
                </div>
              </div>

              <p className="text-xs text-gray-600 dark:text-gray-300 flex items-start gap-2">
                <MapPin className="h-4 w-4 text-orange shrink-0 mt-0.5" />
                <span>{bus.routeSummary}</span>
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <CrowdBadge percent={bus.crowdPercent} />
                <span className="inline-flex items-center gap-1 rounded-full bg-cream dark:bg-slate-800 px-3 py-1 text-xs font-bold">
                  <Armchair className="h-3.5 w-3.5 text-teal" /> {bus.freeSeats} seats free
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-cream dark:bg-slate-800 px-3 py-1 text-xs font-semibold">
                  <Clock className="h-3.5 w-3.5 text-navy-light dark:text-orange" /> Arrives in {bus.etaMinutes} min
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-slate-800">
              <Link
                href={`/buses/${bus.id}`}
                className="flex-1 text-center rounded-xl border border-gray-200 dark:border-slate-700 py-2.5 text-xs font-bold hover:bg-cream dark:hover:bg-slate-800"
              >
                <Bus className="inline h-3.5 w-3.5 mr-1" /> Details
              </Link>
              <Link
                href={`/booking?bus=${bus.id}`}
                className="flex-1 text-center rounded-xl bg-orange py-2.5 text-xs font-bold text-navy shadow hover:bg-orange-light"
              >
                Book Seat →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

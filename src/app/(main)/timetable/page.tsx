'use client';

import { useEffect, useState } from 'react';
import { Clock, Wifi, WifiOff, CheckCircle2 } from 'lucide-react';
import { timetableEntries } from '@/lib/data/timetable';
import { buses } from '@/lib/data/buses';
import { stops } from '@/lib/data/stops';

export default function TimetablePage() {
  const [busFilter, setBusFilter] = useState('all');
  const [stopFilter, setStopFilter] = useState('all');
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setIsOnline(typeof navigator !== 'undefined' ? navigator.onLine : true);
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const filtered = timetableEntries.filter((entry) => {
    if (busFilter !== 'all' && entry.busId !== busFilter) return false;
    if (stopFilter !== 'all' && entry.stopId !== stopFilter) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 px-3.5 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-300 mb-2">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Available Offline • PWA Cached Timetable</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-black">Offline Bus Timetable</h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            Full Kota city bus schedule stored locally and cached via Service Worker — works even with weak or zero signal.
          </p>
        </div>

        <div
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold border self-start ${
            isOnline
              ? 'bg-white dark:bg-slate-900 border-emerald-300 text-teal'
              : 'bg-amber-100 border-amber-400 text-amber-900'
          }`}
        >
          {isOnline ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
          <span>{isOnline ? 'Network: Online (Synced)' : 'Offline Mode Active'}</span>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 border border-gray-100 dark:border-slate-800 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Filter by Bus</label>
          <select
            value={busFilter}
            onChange={(e) => setBusFilter(e.target.value)}
            className="w-full rounded-xl border bg-cream dark:bg-slate-800 px-3 py-2 text-sm font-semibold"
          >
            <option value="all">All Buses (EV-01, EV-07, EV-12, DL-04)</option>
            {buses.map((b) => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Filter by Stop</label>
          <select
            value={stopFilter}
            onChange={(e) => setStopFilter(e.target.value)}
            className="w-full rounded-xl border bg-cream dark:bg-slate-800 px-3 py-2 text-sm font-semibold"
          >
            <option value="all">All 11 Kota Stops</option>
            {stops.map((s) => (
              <option key={s.id} value={s.id}>{s.name} ({s.nameHi})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Schedule Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-white dark:bg-slate-900 p-5 border border-gray-100 dark:border-slate-800 shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="rounded-lg bg-navy text-orange px-2.5 py-0.5 text-xs font-bold">{item.busId}</span>
                <h2 className="font-display font-bold text-lg mt-1.5">{item.stopName}</h2>
                <p className="text-xs text-gray-500">{item.stopNameHi}</p>
              </div>
              <span className="text-xs font-semibold text-teal bg-teal/10 px-2.5 py-1 rounded-full">
                Every {item.frequencyMin} min
              </span>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {item.times.map((time) => (
                <span
                  key={time}
                  className="inline-flex items-center gap-1 rounded-lg bg-cream dark:bg-slate-800 border border-gray-200 dark:border-slate-700 px-2.5 py-1 text-xs font-bold"
                >
                  <Clock className="h-3 w-3 text-orange" /> {time}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

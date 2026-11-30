'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeftRight,
  Award,
  Brain,
  Bus,
  Clock,
  IndianRupee,
  Route as RouteIcon,
  Settings2,
  SlidersHorizontal,
} from 'lucide-react';
import { stops } from '@/lib/data/stops';
import { findBestRoutes, RouteOption, TimeOfDay } from '@/lib/data/mockRoutes';
import { CrowdBadge } from '@/components/ui/CrowdBadge';
import { SimulatedBanner } from '@/components/ui/SimulatedBanner';
import { useApp } from '@/lib/context/AppContext';

const KotaMap = dynamic(() => import('@/components/map/KotaMap'), {
  ssr: false,
  loading: () => (
    <div className="h-[360px] w-full rounded-2xl bg-gray-200 dark:bg-slate-800 animate-pulse flex items-center justify-center text-sm text-gray-500">
      Loading Kota Map...
    </div>
  ),
});

function DashboardContent() {
  const searchParams = useSearchParams();
  const { t, locale, showToast } = useApp();

  const [fromId, setFromId] = useState(searchParams.get('from') || 'talwandi');
  const [toId, setToId] = useState(searchParams.get('to') || 'kota-junction');
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>(
    (searchParams.get('time') as TimeOfDay) || 'morning'
  );
  const [baseFare, setBaseFare] = useState(10);
  const [ratePerKm, setRatePerKm] = useState(1.5);
  const [showFareEditor, setShowFareEditor] = useState(false);

  const routes = useMemo(() => {
    return findBestRoutes(fromId, toId, timeOfDay, baseFare, ratePerKm);
  }, [fromId, toId, timeOfDay, baseFare, ratePerKm]);

  const [selectedRouteId, setSelectedRouteId] = useState<string>('route-best');

  useEffect(() => {
    setSelectedRouteId('route-best');
  }, [fromId, toId, timeOfDay]);

  const selectedRoute: RouteOption =
    routes.find((r) => r.id === selectedRouteId) || routes[0];

  const handleSwap = () => {
    setFromId(toId);
    setToId(fromId);
    showToast('Stops swapped', 'Updated origin and destination.');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <SimulatedBanner className="mb-2" />
          <h1 className="font-display text-3xl sm:text-4xl font-black">
            {locale === 'hi' ? 'AI रूट खोजक' : 'AI Route Finder'}
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            Compare fastest, least crowded routes across Kota with Explainable AI scoring.
          </p>
        </div>

        <button
          onClick={() => setShowFareEditor((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold hover:bg-cream dark:hover:bg-slate-800 self-start"
        >
          <Settings2 className="h-4 w-4 text-orange" />
          <span>Fare Formula: ₹{baseFare} + ₹{ratePerKm}/km</span>
        </button>
      </div>

      {/* Editable Fare Formula Drawer */}
      {showFareEditor && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 border border-orange/40 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="text-xs font-semibold space-y-1">
            <span>Base Fare (₹)</span>
            <input
              type="number"
              min={0}
              max={50}
              value={baseFare}
              onChange={(e) => setBaseFare(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-cream dark:bg-slate-800 px-3 py-2 text-sm"
            />
          </label>
          <label className="text-xs font-semibold space-y-1">
            <span>Rate per km (₹)</span>
            <input
              type="number"
              step={0.5}
              min={0.5}
              max={10}
              value={ratePerKm}
              onChange={(e) => setRatePerKm(Number(e.target.value) || 1)}
              className="w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-cream dark:bg-slate-800 px-3 py-2 text-sm"
            />
          </label>
        </div>
      )}

      {/* Search Form Card */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-md border border-gray-100 dark:border-slate-800">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          {/* From */}
          <div className="md:col-span-4 space-y-1.5">
            <label htmlFor="from-stop" className="text-xs font-bold uppercase text-gray-500">
              {t.common.from}
            </label>
            <select
              id="from-stop"
              value={fromId}
              onChange={(e) => setFromId(e.target.value)}
              className="w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-cream dark:bg-slate-800 px-3.5 py-2.5 text-sm font-semibold"
            >
              {stops.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.nameHi})
                </option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <div className="md:col-span-1 flex justify-center">
            <button
              onClick={handleSwap}
              aria-label="Swap From and To stops"
              className="h-10 w-10 rounded-full bg-orange/20 text-navy dark:text-orange hover:bg-orange hover:text-navy flex items-center justify-center transition-colors"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>
          </div>

          {/* To */}
          <div className="md:col-span-4 space-y-1.5">
            <label htmlFor="to-stop" className="text-xs font-bold uppercase text-gray-500">
              {t.common.to}
            </label>
            <select
              id="to-stop"
              value={toId}
              onChange={(e) => setToId(e.target.value)}
              className="w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-cream dark:bg-slate-800 px-3.5 py-2.5 text-sm font-semibold"
            >
              {stops.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.nameHi})
                </option>
              ))}
            </select>
          </div>

          {/* Time of Day */}
          <div className="md:col-span-3 space-y-1.5">
            <label htmlFor="time-of-day" className="text-xs font-bold uppercase text-gray-500">
              {t.common.timeOfDay}
            </label>
            <select
              id="time-of-day"
              value={timeOfDay}
              onChange={(e) => setTimeOfDay(e.target.value as TimeOfDay)}
              className="w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-cream dark:bg-slate-800 px-3.5 py-2.5 text-sm font-semibold"
            >
              <option value="morning">{t.common.morning} (8–11 AM)</option>
              <option value="afternoon">{t.common.afternoon} (12–4 PM)</option>
              <option value="evening">{t.common.evening} (5–8 PM)</option>
              <option value="night">{t.common.night} (8–11 PM)</option>
            </select>
          </div>
        </div>
      </div>

      {fromId === toId ? (
        <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300 p-6 text-center text-sm font-medium">
          Origin and destination are the same stop. Choose two different Kota stops to compare routes.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 3 Route Cards */}
          <div className="lg:col-span-7 space-y-4">
            {routes.map((route) => {
              const isSelected = selectedRoute.id === route.id;
              return (
                <motion.div
                  key={route.id}
                  whileHover={{ y: -2 }}
                  onClick={() => setSelectedRouteId(route.id)}
                  className={`relative cursor-pointer rounded-2xl bg-white dark:bg-slate-900 p-5 transition-all shadow-sm border-2 ${
                    isSelected
                      ? 'border-orange shadow-lg'
                      : 'border-gray-100 dark:border-slate-800 hover:border-navy-light/40'
                  }`}
                >
                  {route.isBest && (
                    <span className="absolute -top-3 right-4 inline-flex items-center gap-1 rounded-full bg-orange px-3 py-0.5 text-xs font-bold text-navy shadow">
                      <Award className="h-3.5 w-3.5" /> Best Route • AI Score {route.explainable.totalScore}/100
                    </span>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <Bus className="h-5 w-5 text-navy-light dark:text-orange" />
                        <h3 className="font-display font-bold text-lg">{route.label}</h3>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">{route.stopNames.join(' → ')}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-display text-2xl font-black text-navy dark:text-orange flex items-center justify-end">
                        <IndianRupee className="h-5 w-5" />
                        {route.fare}
                      </div>
                      <span className="text-[11px] text-gray-400">{route.distanceKm} km</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
                    <span className="inline-flex items-center gap-1 font-semibold bg-cream dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                      <Clock className="h-3.5 w-3.5 text-teal" /> {route.durationMin} min
                    </span>
                    <CrowdBadge percent={route.crowdPercent} />
                    <span className="inline-flex items-center gap-1 font-semibold bg-cream dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                      <RouteIcon className="h-3.5 w-3.5 text-navy-light dark:text-orange" />{' '}
                      {route.transfers === 0 ? 'Direct (0 transfers)' : `${route.transfers} Transfer`}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-lg font-semibold ${
                        route.trafficStatus === 'Smooth Flow'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : route.trafficStatus === 'Moderate Delay'
                            ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                            : 'bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300'
                      }`}
                    >
                      {route.trafficStatus}
                    </span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-gray-500">AI Score: <b>{route.explainable.totalScore}/100</b></span>
                    <Link
                      href={`/booking?bus=${route.busIds[0]}&from=${encodeURIComponent(route.fromName)}&to=${encodeURIComponent(route.toName)}`}
                      onClick={(e) => e.stopPropagation()}
                      className="rounded-xl bg-navy dark:bg-orange text-white dark:text-navy px-4 py-1.5 text-xs font-bold hover:opacity-90"
                    >
                      {t.common.bookSeat} on {route.busIds[0]} →
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Explainable AI Score + Map Preview */}
          <div className="lg:col-span-5 space-y-5">
            {/* Explainable AI Breakdown */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 p-5 border border-gray-100 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-orange" />
                  <h3 className="font-display font-bold text-lg">Why This Route?</h3>
                </div>
                <span className="rounded-full bg-teal/15 text-teal px-2.5 py-0.5 text-xs font-bold">
                  Score {selectedRoute.explainable.totalScore}/100
                </span>
              </div>

              <p className="text-xs text-gray-600 dark:text-gray-300">
                {selectedRoute.explainable.reasoning}
              </p>

              <div className="space-y-2.5 text-xs">
                {[
                  { label: 'Travel Time (40% weight)', score: selectedRoute.explainable.timeScore, color: 'bg-navy-light' },
                  { label: 'Crowd Comfort (30% weight)', score: selectedRoute.explainable.crowdScore, color: 'bg-teal' },
                  { label: 'Traffic Flow (20% weight)', score: selectedRoute.explainable.trafficScore, color: 'bg-orange' },
                  { label: 'Transfers Penalty (10% weight)', score: selectedRoute.explainable.transferScore, color: 'bg-emerald-500' },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between font-semibold">
                      <span className="flex items-center gap-1"><SlidersHorizontal className="h-3 w-3 text-gray-400" /> {bar.label}</span>
                      <span>{bar.score}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${bar.color} transition-all duration-500`}
                        style={{ width: `${bar.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Preview */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
                <span>Route Map Preview: {selectedRoute.stopNames.join(' → ')}</span>
                <Link href="/live" className="text-teal hover:underline">Open Full Live Map →</Link>
              </div>
              <KotaMap
                mode="route"
                routeCoordinates={selectedRoute.coordinates}
                highlightedStops={selectedRoute.stopNames}
                heightClass="h-[310px]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading Route Finder...</div>}>
      <DashboardContent />
    </Suspense>
  );
}

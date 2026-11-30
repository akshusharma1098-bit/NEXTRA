'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Armchair, Bus, Clock, IndianRupee, MapPin } from 'lucide-react';
import { getBusById } from '@/lib/data/buses';
import { getStopById } from '@/lib/data/stops';
import { CrowdBadge } from '@/components/ui/CrowdBadge';
import { SimulatedBanner } from '@/components/ui/SimulatedBanner';

export default function BusDetailPage() {
  const params = useParams();
  const id = String(params?.id || 'EV-01');
  const bus = getBusById(id);

  if (!bus) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold">Bus Not Found</h1>
        <Link href="/buses" className="inline-block rounded-xl bg-orange px-5 py-2.5 text-sm font-bold text-navy">
          Back to All Buses
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Link href="/buses" className="inline-flex items-center gap-1.5 text-xs font-bold text-teal hover:underline">
        <ArrowLeft className="h-4 w-4" /> All Kota Buses
      </Link>

      <div className="rounded-3xl bg-white dark:bg-slate-900 p-6 sm:p-8 border border-gray-100 dark:border-slate-800 shadow-md space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <SimulatedBanner className="mb-2" />
            <h1 className="font-display text-2xl sm:text-3xl font-black">{bus.name}</h1>
            <p className="text-xs text-gray-500 mt-1">{bus.type} • Plate {bus.plateNumber}</p>
          </div>
          <div className="text-right">
            <div className="font-display text-3xl font-black text-navy dark:text-orange flex items-center justify-end">
              <IndianRupee className="h-6 w-6" /> {bus.demoFare}
            </div>
            <span className="text-xs text-gray-400">Flat Demo Fare</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <CrowdBadge percent={bus.crowdPercent} size="md" />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream dark:bg-slate-800 px-3 py-1 text-sm font-bold">
            <Armchair className="h-4 w-4 text-teal" /> {bus.freeSeats} / {bus.totalSeats} seats free
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream dark:bg-slate-800 px-3 py-1 text-sm font-semibold">
            <Clock className="h-4 w-4 text-orange" /> Next arrival in {bus.etaMinutes} min
          </span>
        </div>

        {/* Route Timeline */}
        <div className="space-y-3 pt-2">
          <h2 className="font-display font-bold text-lg flex items-center gap-2">
            <Bus className="h-5 w-5 text-teal" /> Stop Sequence
          </h2>
          <div className="space-y-3 pl-2">
            {bus.stopIds.map((sid, idx) => {
              const stop = getStopById(sid);
              if (!stop) return null;
              return (
                <div key={sid} className="flex items-center gap-3">
                  <div className="h-7 w-7 rounded-full bg-navy text-orange text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>
                  <div className="flex-1 rounded-xl bg-cream dark:bg-slate-800 px-4 py-2.5 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-sm">{stop.name}</div>
                      <div className="text-[11px] text-gray-500">{stop.area}</div>
                    </div>
                    <MapPin className="h-4 w-4 text-teal" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href={`/booking?bus=${bus.id}`}
            className="flex-1 text-center rounded-2xl bg-orange py-3.5 text-sm font-bold text-navy shadow hover:bg-orange-light"
          >
            Select Seat & Reserve →
          </Link>
          <Link
            href="/live"
            className="rounded-2xl border border-gray-200 dark:border-slate-700 px-6 py-3.5 text-sm font-bold hover:bg-cream dark:hover:bg-slate-800"
          >
            Track on Live Map
          </Link>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Bus as BusIcon, Megaphone, Navigation, Users, X } from 'lucide-react';
import { Bus, buses } from '@/lib/data/buses';
import { stops } from '@/lib/data/stops';
import { CrowdBadge } from '@/components/ui/CrowdBadge';
import { SimulatedBanner } from '@/components/ui/SimulatedBanner';
import { useApp } from '@/lib/context/AppContext';

const KotaMap = dynamic(() => import('@/components/map/KotaMap'), {
  ssr: false,
  loading: () => (
    <div className="h-[460px] w-full rounded-2xl bg-gray-200 dark:bg-slate-800 animate-pulse flex items-center justify-center text-sm text-gray-500">
      Loading Live Kota Map...
    </div>
  ),
});

export default function LiveMapPage() {
  const { crowdReports, addCrowdReport, locale } = useApp();
  const [selectedBus, setSelectedBus] = useState<Bus>(buses[0]);
  const [modalOpen, setModalOpen] = useState(false);

  const [reportBus, setReportBus] = useState(buses[0].id);
  const [reportStop, setReportStop] = useState(stops[0].name);
  const [reportCrowd, setReportCrowd] = useState<'Low' | 'Moderate' | 'High'>('Moderate');
  const [reportTraffic, setReportTraffic] = useState<'Clear' | 'Slow' | 'Heavy'>('Slow');
  const [reportNote, setReportNote] = useState('');

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    const stopObj = stops.find((s) => s.name === reportStop) || stops[0];
    addCrowdReport({
      busId: reportBus,
      stopName: reportStop,
      crowdLevel: reportCrowd,
      trafficLevel: reportTraffic,
      note: reportNote || 'Reported via Live Kota Map.',
      lat: stopObj.lat,
      lng: stopObj.lng,
    });
    setReportNote('');
    setModalOpen(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <SimulatedBanner text="Simulated Live GPS & Traffic Corridors" className="mb-2" />
          <h1 className="font-display text-3xl sm:text-4xl font-black">
            {locale === 'hi' ? 'लाइव कोटा बस मैप' : 'Live Kota Bus Map'}
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            Click any moving bus to inspect ETA, seats, and crowd status, or submit a live rider report.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-2xl bg-orange px-5 py-3 text-sm font-bold text-navy shadow-md hover:bg-orange-light transition-transform hover:scale-105 self-start"
        >
          <Megaphone className="h-4 w-4" />
          <span>Report Crowd / Traffic</span>
        </button>
      </div>

      {/* Bus Quick Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {buses.map((b) => (
          <button
            key={b.id}
            onClick={() => setSelectedBus(b)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold border transition-all ${
              selectedBus.id === b.id
                ? 'bg-navy text-white border-navy dark:bg-orange dark:text-navy dark:border-orange shadow'
                : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700 hover:border-orange'
            }`}
          >
            <BusIcon className="h-3.5 w-3.5" />
            <span>{b.code}</span>
            <span className="opacity-75">({b.crowdPercent}%)</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Map */}
        <div className="lg:col-span-8 space-y-3">
          <KotaMap
            mode="live"
            selectedBusId={selectedBus.id}
            onSelectBus={(bus) => setSelectedBus(bus)}
            reports={crowdReports}
            heightClass="h-[460px]"
          />
          {/* Legend */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600 dark:text-gray-300 bg-white dark:bg-slate-900 rounded-xl px-4 py-2.5 border border-gray-100 dark:border-slate-800">
            <span className="font-bold text-navy dark:text-cream">Traffic Legend:</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-5 rounded bg-emerald-500" /> Clear</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-5 rounded bg-amber-500" /> Slow</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-5 rounded bg-red-500" /> Heavy</span>
            <span className="flex items-center gap-1.5 ml-auto"><span className="h-4 w-4 rounded-full bg-orange text-navy text-[10px] font-bold inline-flex items-center justify-center">!</span> Rider Report</span>
          </div>
        </div>

        {/* Selected Bus + Rider Reports Feed */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 p-5 border-2 border-orange shadow-md space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase text-teal">{selectedBus.type} • {selectedBus.plateNumber}</span>
                <h2 className="font-display text-xl font-bold mt-0.5">{selectedBus.name}</h2>
              </div>
              <span className="rounded-xl bg-navy text-orange px-3 py-1 text-xs font-bold">
                ₹{selectedBus.demoFare}
              </span>
            </div>

            <p className="text-xs text-gray-600 dark:text-gray-300 flex items-start gap-1.5">
              <Navigation className="h-4 w-4 text-teal shrink-0 mt-0.5" />
              <span>{selectedBus.routeSummary}</span>
            </p>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-cream dark:bg-slate-800 p-2.5">
                <div className="text-lg font-black text-navy dark:text-orange">{selectedBus.etaMinutes} min</div>
                <div className="text-[11px] text-gray-500">ETA</div>
              </div>
              <div className="rounded-xl bg-cream dark:bg-slate-800 p-2.5">
                <div className="text-lg font-black text-teal">{selectedBus.freeSeats}</div>
                <div className="text-[11px] text-gray-500">Free Seats</div>
              </div>
              <div className="rounded-xl bg-cream dark:bg-slate-800 p-2.5">
                <div className="text-lg font-black">{selectedBus.speedKmh} km/h</div>
                <div className="text-[11px] text-gray-500">Speed</div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <CrowdBadge percent={selectedBus.crowdPercent} size="md" />
              <Link
                href={`/booking?bus=${selectedBus.id}`}
                className="rounded-xl bg-navy dark:bg-orange text-white dark:text-navy px-4 py-2 text-xs font-bold hover:opacity-90"
              >
                Reserve Seat →
              </Link>
            </div>
          </div>

          {/* Live Crowd Reports Feed */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 border border-gray-100 dark:border-slate-800 space-y-3">
            <h3 className="font-display font-bold text-sm flex items-center gap-2">
              <Users className="h-4 w-4 text-orange" /> Recent Rider Reports ({crowdReports.length})
            </h3>
            <div className="space-y-2 max-h-[210px] overflow-y-auto pr-1">
              {crowdReports.map((r) => (
                <div key={r.id} className="rounded-xl bg-cream dark:bg-slate-800 p-3 text-xs space-y-1">
                  <div className="flex justify-between font-bold">
                    <span>{r.busId} • {r.stopName}</span>
                    <span className="text-gray-400 font-normal">{r.timestamp}</span>
                  </div>
                  <div className="text-teal font-semibold">
                    Crowd: {r.crowdLevel} • Traffic: {r.trafficLevel}
                  </div>
                  {r.note && <p className="text-gray-600 dark:text-gray-300">{r.note}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Report Crowd / Traffic Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div role="dialog" aria-label="Report Crowd or Traffic" className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 p-6 shadow-2xl border border-gray-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-bold">Report Crowd / Traffic</h2>
              <button onClick={() => setModalOpen(false)} aria-label="Close modal" className="p-1 text-gray-400 hover:text-gray-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmitReport} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold mb-1">Bus</label>
                <select value={reportBus} onChange={(e) => setReportBus(e.target.value)} className="w-full rounded-xl border bg-cream dark:bg-slate-800 px-3 py-2">
                  {buses.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Stop</label>
                <select value={reportStop} onChange={(e) => setReportStop(e.target.value)} className="w-full rounded-xl border bg-cream dark:bg-slate-800 px-3 py-2">
                  {stops.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Crowd Level</label>
                  <select value={reportCrowd} onChange={(e) => setReportCrowd(e.target.value as 'Low' | 'Moderate' | 'High')} className="w-full rounded-xl border bg-cream dark:bg-slate-800 px-3 py-2">
                    <option value="Low">Low</option>
                    <option value="Moderate">Moderate</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Traffic Status</label>
                  <select value={reportTraffic} onChange={(e) => setReportTraffic(e.target.value as 'Clear' | 'Slow' | 'Heavy')} className="w-full rounded-xl border bg-cream dark:bg-slate-800 px-3 py-2">
                    <option value="Clear">Clear</option>
                    <option value="Slow">Slow</option>
                    <option value="Heavy">Heavy</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Note (optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Coaching shift rush near circle"
                  value={reportNote}
                  onChange={(e) => setReportNote(e.target.value)}
                  className="w-full rounded-xl border bg-cream dark:bg-slate-800 px-3 py-2"
                />
              </div>
              <button type="submit" className="w-full rounded-xl bg-orange py-2.5 font-bold text-navy hover:bg-orange-light">
                Publish Report to Map
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

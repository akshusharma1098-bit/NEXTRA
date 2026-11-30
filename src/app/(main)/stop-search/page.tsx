'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Bus, LocateFixed, MapPin, Search } from 'lucide-react';
import { calculateDistanceKm, stops, Stop } from '@/lib/data/stops';
import { buses } from '@/lib/data/buses';
import { CrowdBadge } from '@/components/ui/CrowdBadge';
import { SimulatedBanner } from '@/components/ui/SimulatedBanner';
import { useApp } from '@/lib/context/AppContext';

export default function StopSearchPage() {
  const { showToast } = useApp();
  const [query, setQuery] = useState('');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);

  const handleUseLocation = () => {
    setLocating(true);
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          // If user is outside Kota, gently keep realistic Kota coords or use real if nearby
          const distFromKota = calculateDistanceKm(pos.coords.latitude, pos.coords.longitude, 25.175, 75.85);
          if (distFromKota > 60) {
            setUserCoords({ lat: 25.1475, lng: 75.8478 }); // Talwandi vicinity demo fallback
            showToast('Simulated Kota GPS', 'Detected outside Kota; placed demo pin near Talwandi.', 'default');
          } else {
            setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
            showToast('Location found', 'Sorted Kota stops by distance from you.', 'success');
          }
          setLocating(false);
        },
        () => {
          setUserCoords({ lat: 25.1475, lng: 75.8478 });
          showToast('Simulated Kota Location', 'Placed demo GPS pin near Talwandi.', 'default');
          setLocating(false);
        }
      );
    } else {
      setUserCoords({ lat: 25.1475, lng: 75.8478 });
      setLocating(false);
    }
  };

  const rankedStops = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = stops.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.nameHi.includes(query.trim()) ||
        s.area.toLowerCase().includes(q) ||
        s.buses.some((b) => b.toLowerCase().includes(q))
    );

    if (!userCoords) return filtered.map((s) => ({ stop: s, dist: null as number | null }));

    return filtered
      .map((s) => ({
        stop: s,
        dist: calculateDistanceKm(userCoords.lat, userCoords.lng, s.lat, s.lng),
      }))
      .sort((a, b) => (a.dist ?? 0) - (b.dist ?? 0));
  }, [query, userCoords]);

  const nearest: { stop: Stop; dist: number | null } | null = userCoords && rankedStops.length > 0 ? rankedStops[0] : null;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <SimulatedBanner className="mb-2" />
          <h1 className="font-display text-3xl sm:text-4xl font-black">Nearby Stop Search</h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            Search all 11 Kota stops or detect the nearest stop and incoming buses.
          </p>
        </div>

        <button
          onClick={handleUseLocation}
          disabled={locating}
          className="inline-flex items-center gap-2 rounded-2xl bg-teal text-white px-5 py-3 text-sm font-bold shadow hover:bg-teal-light self-start"
        >
          <LocateFixed className={`h-4 w-4 ${locating ? 'animate-spin' : ''}`} />
          <span>{locating ? 'Locating...' : 'Use My Location'}</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="h-5 w-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search stop (e.g. Talwandi, Kota Junction, Aerodrome) or bus (EV-01)..."
          className="w-full rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-12 pr-4 py-3.5 text-sm shadow-sm"
        />
      </div>

      {/* Nearest Stop Highlight */}
      {nearest && (
        <div className="rounded-2xl bg-navy text-cream p-5 border-2 border-orange flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
          <div>
            <span className="text-xs font-bold uppercase text-orange">Nearest Stop ({nearest.dist} km away)</span>
            <h2 className="font-display text-2xl font-bold mt-0.5">{nearest.stop.name}</h2>
            <p className="text-xs text-gray-300">{nearest.stop.area} • Next buses: {nearest.stop.buses.join(', ')}</p>
          </div>
          <Link
            href={`/dashboard?from=${nearest.stop.id}`}
            className="rounded-xl bg-orange text-navy px-5 py-2.5 text-xs font-bold hover:bg-orange-light text-center"
          >
            Find Route From Here →
          </Link>
        </div>
      )}

      {/* Stops Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {rankedStops.map(({ stop, dist }) => {
          const servingBuses = buses.filter((b) => stop.buses.includes(b.id));
          return (
            <div
              key={stop.id}
              className="rounded-2xl bg-white dark:bg-slate-900 p-5 border border-gray-100 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-bold text-lg flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-orange shrink-0" />
                      {stop.name}
                    </h3>
                    <p className="text-xs text-gray-500">{stop.nameHi} • {stop.area}</p>
                  </div>
                  {dist !== null ? (
                    <span className="rounded-full bg-teal/15 text-teal px-2.5 py-0.5 text-xs font-bold">{dist} km</span>
                  ) : stop.popular ? (
                    <span className="rounded-full bg-orange/20 text-navy dark:text-orange px-2.5 py-0.5 text-[10px] font-bold">Popular</span>
                  ) : null}
                </div>

                <div className="mt-4 space-y-2">
                  <div className="text-[11px] font-bold uppercase text-gray-400">Next Arriving Buses</div>
                  {servingBuses.map((b) => (
                    <div key={b.id} className="flex items-center justify-between rounded-xl bg-cream dark:bg-slate-800 px-3 py-2 text-xs">
                      <span className="font-bold flex items-center gap-1.5">
                        <Bus className="h-3.5 w-3.5 text-navy-light dark:text-orange" /> {b.code} ({b.etaMinutes} min)
                      </span>
                      <CrowdBadge percent={b.crowdPercent} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-2 border-t dark:border-slate-800">
                <Link
                  href={`/predict?stop=${stop.id}`}
                  className="flex-1 text-center rounded-xl border border-gray-200 dark:border-slate-700 py-2 text-xs font-bold hover:bg-cream dark:hover:bg-slate-800"
                >
                  Crowd Forecast
                </Link>
                <Link
                  href={`/dashboard?from=${stop.id}`}
                  className="flex-1 text-center rounded-xl bg-navy dark:bg-orange text-white dark:text-navy py-2 text-xs font-bold"
                >
                  Plan Route →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

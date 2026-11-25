import React, { useEffect, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { stops, busRoutes } from '@/data/stops';
import { locations } from '@/data/mock';
import { Radio, AlertTriangle, CheckCircle2, Bus } from 'lucide-react';

const STOP_COORDS: Record<string, { x: number; y: number }> = {
  s1: { x: 140, y: 240 },
  s2: { x: 350, y: 55 },
  s3: { x: 95, y: 95 },
  s4: { x: 185, y: 205 },
  s5: { x: 205, y: 165 },
  s6: { x: 85, y: 195 },
  s7: { x: 235, y: 130 },
  s8: { x: 260, y: 220 },
  s9: { x: 170, y: 75 },
  s10: { x: 160, y: 225 },
  s11: { x: 315, y: 245 },
};

export default function LivePage() {
  const { buses, reports, lastUpdatedSeconds, addReport } = useApp();
  const [busStep, setBusStep] = useState<Record<string, number>>({
    'EV-01': 0,
    'EV-07': 1,
    'EV-12': 0,
    'DL-04': 1,
  });
  const [selectedBusId, setSelectedBusId] = useState<string>('EV-01');

  // Crowd report form state
  const [location, setLocation] = useState('Talwandi');
  const [crowd, setCrowd] = useState<'Empty' | 'Low' | 'Moderate' | 'Crowded'>('Low');
  const [traffic, setTraffic] = useState<'Clear' | 'Slow' | 'Heavy'>('Clear');
  const [cooldown, setCooldown] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setBusStep((prev) => {
        const next: Record<string, number> = {};
        buses.forEach((b) => {
          const r = busRoutes[b.id] || ['s1'];
          next[b.id] = ((prev[b.id] ?? 0) + 1) % r.length;
        });
        return next;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, [buses]);

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cooldown) return;
    addReport({ location, crowd, traffic });
    setSuccessMsg('Report submitted! Live crowd intelligence updated.');
    setCooldown(true);
    setTimeout(() => setSuccessMsg(''), 3000);
    setTimeout(() => setCooldown(false), 5000);
  };

  const selectedBus = buses.find((b) => b.id === selectedBusId) || buses[0];
  const selectedRouteStops = (busRoutes[selectedBus.id] || [])
    .map((id) => stops.find((s) => s.id === id)?.name)
    .filter(Boolean)
    .join(' → ');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Live Kota Mobility Map</h1>
          <p className="text-sm text-gray-500">
            Live bus tracking, traffic conditions, and passenger stop locations
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
            <Radio size={14} className="animate-pulse" />
            SIMULATED LIVE DATA
          </span>
          <span className="text-xs font-medium text-gray-500 bg-white border border-gray-200 px-3 py-1 rounded-full">
            Updated {lastUpdatedSeconds} seconds ago
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Interactive Map */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-3xl p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5"><span className="w-3 h-1.5 rounded bg-emerald inline-block" /> Clear Traffic</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-1.5 rounded bg-amber-400 inline-block" /> Slow Traffic</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-1.5 rounded bg-red-500 inline-block" /> Heavy Traffic</span>
            </div>
            <span className="text-gray-500">Click any bus marker to inspect route</span>
          </div>

          <div className="bg-slate-50 rounded-2xl border border-gray-200 overflow-hidden">
            <svg viewBox="0 0 420 290" className="w-full h-auto">
              {/* Grid lines */}
              <defs>
                <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="420" height="290" fill="url(#grid)" />

              {/* Bus Routes with animated traffic colors */}
              {Object.entries(busRoutes).map(([busId, stopIds], idx) => {
                const points = stopIds
                  .map((id) => STOP_COORDS[id])
                  .filter(Boolean)
                  .map((p) => `${p.x},${p.y}`)
                  .join(' ');
                const trafficColor = idx === 0 ? '#10b981' : idx === 1 ? '#f59e0b' : idx === 2 ? '#10b981' : '#ef4444';
                return (
                  <polyline
                    key={busId}
                    points={points}
                    fill="none"
                    stroke={trafficColor}
                    strokeWidth={selectedBusId === busId ? '5' : '3'}
                    strokeDasharray="8 5"
                    opacity={selectedBusId === busId ? 1 : 0.65}
                  >
                    <animate attributeName="stroke-dashoffset" from="26" to="0" dur="1.6s" repeatCount="indefinite" />
                  </polyline>
                );
              })}

              {/* Bus Stops */}
              {stops.map((stop) => {
                const pt = STOP_COORDS[stop.id];
                if (!pt) return null;
                return (
                  <g key={stop.id}>
                    <circle cx={pt.x} cy={pt.y} r="5" fill="#ffffff" stroke="#475569" strokeWidth="2" />
                    <text x={pt.x + 7} y={pt.y + 3} fontSize="9" fill="#334155" fontWeight="600">
                      {stop.name}
                    </text>
                  </g>
                );
              })}

              {/* Moving Buses with SVG pulse */}
              {buses.map((bus) => {
                const r = busRoutes[bus.id] || ['s1'];
                const curStopId = r[busStep[bus.id] ?? 0];
                const pt = STOP_COORDS[curStopId];
                if (!pt) return null;
                const isSelected = selectedBusId === bus.id;
                const busColor = bus.fuelType === 'e-bus' ? '#0891b2' : '#d97706';
                return (
                  <g
                    key={bus.id}
                    onClick={() => setSelectedBusId(bus.id)}
                    className="cursor-pointer"
                  >
                    <circle cx={pt.x} cy={pt.y} r="14" fill="none" stroke={busColor} strokeWidth="2" opacity="0.6">
                      <animate attributeName="r" values="10;20;10" dur="2.4s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.7;0;0.7" dur="2.4s" repeatCount="indefinite" />
                    </circle>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 13 : 10}
                      fill={busColor}
                      stroke="#ffffff"
                      strokeWidth="2.5"
                    />
                    <text
                      x={pt.x}
                      y={pt.y + 3}
                      fontSize="7"
                      fill="#ffffff"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {bus.id.split('-')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected Bus Route Info */}
          <div className="mt-4 p-4 rounded-2xl bg-cyan/5 border border-cyan/20 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-cyan uppercase">Selected Bus Route</p>
              <p className="font-bold text-gray-900">
                {selectedBus.name} — {selectedRouteStops}
              </p>
            </div>
            <div className="flex gap-4 text-sm">
              <span>Crowd: <strong>{selectedBus.crowd}%</strong></span>
              <span>Seats Left: <strong className="text-emerald">{selectedBus.seats - selectedBus.occupancy}</strong></span>
            </div>
          </div>
        </div>

        {/* Live Status & Crowd Reporting */}
        <div className="space-y-5">
          <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Bus size={18} className="text-cyan" /> Live Bus Status
            </h2>
            <div className="space-y-2.5">
              {buses.map((bus) => {
                const level =
                  bus.crowd <= 20 ? 'EMPTY' : bus.crowd <= 35 ? 'LOW' : bus.crowd <= 65 ? 'MODERATE' : 'HEAVY';
                return (
                  <button
                    key={bus.id}
                    onClick={() => setSelectedBusId(bus.id)}
                    className={`w-full text-left p-3 rounded-xl border transition ${
                      selectedBusId === bus.id
                        ? 'border-cyan bg-cyan/5'
                        : 'border-gray-100 bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-gray-900">{bus.id}</span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white border border-gray-200">
                        {bus.crowd}% • {level}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">{bus.route}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Community Crowd Report Form */}
          <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <AlertTriangle size={18} className="text-amber-500" /> Report Live Crowd
            </h2>
            {successMsg && (
              <div className="mb-3 p-2.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-medium flex items-center gap-1.5">
                <CheckCircle2 size={14} /> {successMsg}
              </div>
            )}
            <form onSubmit={handleReportSubmit} className="space-y-3 text-sm">
              <select
                className="w-full border border-gray-200 rounded-xl p-2.5 bg-gray-50"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-2">
                <select
                  className="border border-gray-200 rounded-xl p-2.5 bg-gray-50"
                  value={crowd}
                  onChange={(e) => setCrowd(e.target.value as typeof crowd)}
                >
                  <option value="Empty">Empty</option>
                  <option value="Low">Low</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Crowded">Crowded</option>
                </select>
                <select
                  className="border border-gray-200 rounded-xl p-2.5 bg-gray-50"
                  value={traffic}
                  onChange={(e) => setTraffic(e.target.value as typeof traffic)}
                >
                  <option value="Clear">Clear Traffic</option>
                  <option value="Slow">Slow Traffic</option>
                  <option value="Heavy">Heavy Traffic</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={cooldown}
                className="w-full py-2.5 rounded-xl bg-cyan text-white font-semibold hover:bg-cyan/90 disabled:opacity-50"
              >
                {cooldown ? 'Cooldown active (5s)...' : 'Submit Report'}
              </button>
            </form>

            <div className="mt-4 pt-3 border-t border-gray-100 space-y-2">
              <p className="text-xs font-bold text-gray-500 uppercase">Recent Community Reports</p>
              {reports.slice(0, 3).map((r) => (
                <div key={r.id} className="text-xs flex justify-between text-gray-700 bg-gray-50 p-2 rounded-lg">
                  <span>
                    <strong>{r.location}</strong> — {r.crowd}, {r.traffic}
                  </span>
                  <span className="text-gray-400">{r.timestamp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

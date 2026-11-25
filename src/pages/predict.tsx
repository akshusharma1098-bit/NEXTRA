import React, { useState } from 'react';
import { locations } from '@/data/mock';
import { TrendingUp, Cpu } from 'lucide-react';

function predictCrowd(base: number, hourFactor: number) {
  const in15 = Math.min(95, Math.round(base + 9 + hourFactor));
  const in30 = Math.min(98, Math.round(base + 25 + hourFactor * 1.5));
  return [base, in15, in30];
}

export default function PredictPage() {
  const [selectedStop, setSelectedStop] = useState('Talwandi');
  const [timeSlot, setTimeSlot] = useState<'morning' | 'evening' | 'night'>('evening');

  const baseCrowd = selectedStop === 'Talwandi' ? 22 : selectedStop === 'Kota Junction' ? 34 : 26;
  const hourFactor = timeSlot === 'evening' ? 0 : timeSlot === 'morning' ? 6 : -5;
  const [now, min15, min30] = predictCrowd(baseCrowd, hourFactor);

  // Map percentage (0-100) to SVG Y (160 to 20)
  const toY = (pct: number) => 160 - (pct / 100) * 140;

  return (
    <section className="max-w-3xl mx-auto py-4 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
            <TrendingUp className="text-cyan" /> AI Crowd Prediction
          </h1>
          <p className="text-sm text-gray-500">
            Forecasts crowd density using time of day, traffic & historical transit patterns
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold">
          SIMULATED AI PREDICTION — DEMO DATA
        </span>
      </div>

      <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Location</label>
            <select
              className="w-full border border-gray-200 rounded-xl p-2.5 bg-gray-50 font-medium"
              value={selectedStop}
              onChange={(e) => setSelectedStop(e.target.value)}
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Time Window</label>
            <select
              className="w-full border border-gray-200 rounded-xl p-2.5 bg-gray-50 font-medium"
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value as typeof timeSlot)}
            >
              <option value="morning">Morning Peak (8–11 AM)</option>
              <option value="evening">Evening Commute (5–9 PM)</option>
              <option value="night">Late Evening (9–11 PM)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
            <p className="text-xs font-semibold text-emerald-700">Current</p>
            <p className="text-3xl font-extrabold text-emerald-800 mt-1">{now}%</p>
          </div>
          <div className="p-4 rounded-2xl bg-cyan/10 border border-cyan/20 text-center">
            <p className="text-xs font-semibold text-cyan">In 15 Minutes</p>
            <p className="text-3xl font-extrabold text-cyan mt-1">{min15}%</p>
          </div>
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center">
            <p className="text-xs font-semibold text-amber-700">In 30 Minutes</p>
            <p className="text-3xl font-extrabold text-amber-800 mt-1">{min30}%</p>
          </div>
        </div>

        {/* SVG Line Chart */}
        <div className="bg-slate-50 rounded-2xl border border-gray-200 p-4">
          <svg viewBox="0 0 400 190" className="w-full h-52">
            <line x1="40" y1="20" x2="40" y2="160" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="40" y1="160" x2="360" y2="160" stroke="#cbd5e1" strokeWidth="1" />
            <polyline
              fill="none"
              stroke="#0891b2"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={`70,${toY(now)} 200,${toY(min15)} 330,${toY(min30)}`}
            />
            {[
              { x: 70, y: toY(now), label: 'Now', val: now },
              { x: 200, y: toY(min15), label: '+15 min', val: min15 },
              { x: 330, y: toY(min30), label: '+30 min', val: min30 },
            ].map((pt) => (
              <g key={pt.label}>
                <circle cx={pt.x} cy={pt.y} r="6" fill="#0891b2" stroke="#ffffff" strokeWidth="2" />
                <text x={pt.x} y={pt.y - 12} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0f172a">
                  {pt.val}%
                </text>
                <text x={pt.x} y="180" textAnchor="middle" fontSize="11" fill="#475569">
                  {pt.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Cpu size={14} className="text-cyan" />
          Architecture ready for Python FastAPI / scikit-learn ML inference endpoint.
        </div>
      </div>
    </section>
  );
}

'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { AlertTriangle, Brain, Clock, Cpu, Database, TrendingUp } from 'lucide-react';
import { stops } from '@/lib/data/stops';
import { predictCrowd, CrowdPredictionResult, TimePeriod } from '@/lib/api/predict';
import { SimulatedBanner } from '@/components/ui/SimulatedBanner';
import { CrowdBadge } from '@/components/ui/CrowdBadge';
import { useApp } from '@/lib/context/AppContext';

function PredictContent() {
  const searchParams = useSearchParams();
  const { locale } = useApp();

  const [stopId, setStopId] = useState(searchParams.get('stop') || 'talwandi');
  const [period, setPeriod] = useState<TimePeriod>(
    (searchParams.get('period') as TimePeriod) || 'morning'
  );
  const [chartType, setChartType] = useState<'bar' | 'line'>('bar');
  const [result, setResult] = useState<CrowdPredictionResult | null>(null);

  useEffect(() => {
    const stopObj = stops.find((s) => s.id === stopId) || stops[0];
    predictCrowd({
      stopId: stopObj.id,
      stopName: stopObj.name,
      period,
    }).then(setResult);
  }, [stopId, period]);

  const getBarColor = (pct: number) =>
    pct < 40 ? '#1F7A6B' : pct < 70 ? '#F5A31A' : '#EF4444';

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <SimulatedBanner text="Simulated Forecast • Adapter ready for FastAPI + scikit-learn" className="mb-2" />
          <h1 className="font-display text-3xl sm:text-4xl font-black">
            {locale === 'hi' ? 'भीड़ पूर्वानुमान (15–30 मिनट)' : 'AI Crowd Prediction'}
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            Forecast bus stop congestion Now, +15 min, and +30 min ahead before stepping out.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-white dark:bg-slate-900 p-1 border border-gray-200 dark:border-slate-700 self-start">
          <button
            onClick={() => setChartType('bar')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${chartType === 'bar' ? 'bg-navy text-white dark:bg-orange dark:text-navy' : 'text-gray-500'}`}
          >
            Bar Chart
          </button>
          <button
            onClick={() => setChartType('line')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${chartType === 'line' ? 'bg-navy text-white dark:bg-orange dark:text-navy' : 'text-gray-500'}`}
          >
            Trend Line
          </button>
        </div>
      </div>

      {/* Selector Controls */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 p-5 border border-gray-100 dark:border-slate-800 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="predict-stop" className="block text-xs font-bold uppercase text-gray-500 mb-1.5">
            Select Kota Stop
          </label>
          <select
            id="predict-stop"
            value={stopId}
            onChange={(e) => setStopId(e.target.value)}
            className="w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-cream dark:bg-slate-800 px-3.5 py-2.5 text-sm font-semibold"
          >
            {stops.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.nameHi}) — {s.area}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-500 mb-1.5">
            Time Period
          </label>
          <div className="grid grid-cols-4 gap-2">
            {(['morning', 'afternoon', 'evening', 'night'] as TimePeriod[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`rounded-xl py-2.5 text-xs font-bold capitalize border transition-colors ${
                  period === p
                    ? 'bg-orange text-navy border-orange shadow-sm'
                    : 'bg-cream dark:bg-slate-800 border-gray-200 dark:border-slate-700'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Chart Card */}
          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 p-6 border border-gray-100 dark:border-slate-800 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-teal" />
                {result.stopName} Forecast
              </h2>
              <span className="text-xs text-gray-400">Updated: Simulated</span>
            </div>

            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                {chartType === 'bar' ? (
                  <BarChart data={result.points} margin={{ top: 10, right: 15, left: -15, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="horizon" />
                    <YAxis domain={[0, 100]} unit="%" />
                    <Tooltip formatter={(val: number) => [`${val}% Crowd`, 'Predicted']} />
                    <Bar dataKey="crowdPercent" radius={[12, 12, 0, 0]} maxBarSize={72}>
                      {result.points.map((entry, idx) => (
                        <Cell key={idx} fill={getBarColor(entry.crowdPercent)} />
                      ))}
                    </Bar>
                  </BarChart>
                ) : (
                  <LineChart data={result.points} margin={{ top: 10, right: 15, left: -15, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="horizon" />
                    <YAxis domain={[0, 100]} unit="%" />
                    <Tooltip formatter={(val: number) => [`${val}% Crowd`, 'Predicted']} />
                    <Line
                      type="monotone"
                      dataKey="crowdPercent"
                      stroke="#F5A31A"
                      strokeWidth={4}
                      dot={{ r: 6, fill: '#0B1B2E', stroke: '#F5A31A', strokeWidth: 3 }}
                    />
                  </LineChart>
                )}
              </ResponsiveContainer>
            </div>

            {/* 3 Summary Stat Tiles */}
            <div className="grid grid-cols-3 gap-3">
              {result.points.map((pt) => (
                <div key={pt.horizon} className="rounded-xl bg-cream dark:bg-slate-800 p-3 text-center space-y-1.5">
                  <div className="text-xs font-semibold text-gray-500">{pt.horizon}</div>
                  <div className="font-display text-2xl font-black">{pt.crowdPercent}%</div>
                  <div className="flex justify-center">
                    <CrowdBadge percent={pt.crowdPercent} showPercent={false} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendation + Inputs Used */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-navy text-cream p-6 shadow-md border-l-4 border-l-orange space-y-3">
              <div className="flex items-center gap-2 text-orange font-bold text-xs uppercase tracking-wider">
                <AlertTriangle className="h-4 w-4" /> AI Commuter Advice
              </div>
              <p className="font-display text-lg font-bold leading-snug">
                {locale === 'hi' ? result.recommendationHi : result.recommendation}
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 border border-gray-100 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="font-display font-bold text-lg flex items-center gap-2">
                <Brain className="h-5 w-5 text-teal" /> Model Signals Used
              </h3>
              <div className="space-y-3 text-xs">
                <div className="flex items-center gap-3 rounded-xl bg-cream dark:bg-slate-800 p-3">
                  <Clock className="h-4 w-4 text-orange shrink-0" />
                  <div>
                    <div className="font-bold">Time Window</div>
                    <div className="text-gray-600 dark:text-gray-300">{result.signalsUsed.timeFactor}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-cream dark:bg-slate-800 p-3">
                  <Cpu className="h-4 w-4 text-navy-light dark:text-orange shrink-0" />
                  <div>
                    <div className="font-bold">Traffic Signal</div>
                    <div className="text-gray-600 dark:text-gray-300">{result.signalsUsed.trafficFactor}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-cream dark:bg-slate-800 p-3">
                  <Database className="h-4 w-4 text-teal shrink-0" />
                  <div>
                    <div className="font-bold">Past Patterns</div>
                    <div className="text-gray-600 dark:text-gray-300">{result.signalsUsed.historicalPattern}</div>
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-gray-500 pt-2 border-t dark:border-slate-800">
                Adapter: <code>/src/lib/api/predict.ts</code> — Simulated today; swap in FastAPI + scikit-learn endpoint when deploying ML backend.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PredictPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading Crowd Prediction...</div>}>
      <PredictContent />
    </Suspense>
  );
}

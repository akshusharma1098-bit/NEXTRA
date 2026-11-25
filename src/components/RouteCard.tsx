import React from 'react';
import Link from 'next/link';

export type RouteItem = {
  id: string;
  name: string;
  duration: number;
  crowd: number;
  traffic: number;
  waiting: number;
  transfers: number;
  score: number;
};

export default function RouteCard({
  route,
  recommended,
  savedMins,
}: {
  route: RouteItem;
  recommended?: boolean;
  savedMins?: number;
}) {
  const crowdLabel =
    route.crowd <= 20 ? 'EMPTY' : route.crowd <= 35 ? 'LOW' : route.crowd <= 65 ? 'MODERATE' : 'HEAVY';

  const crowdColor =
    route.crowd <= 35
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : route.crowd <= 65
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-red-50 text-red-700 border-red-200';

  return (
    <div
      className={`rounded-2xl p-5 bg-white transition mb-4 ${
        recommended
          ? 'border-2 border-cyan shadow-md'
          : 'border border-gray-200 shadow-xs hover:shadow-md'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-bold text-gray-900">{route.name}</h3>
          {recommended && (
            <span className="bg-emerald text-white text-xs font-bold px-2.5 py-1 rounded-full">
              AI RECOMMENDED
            </span>
          )}
        </div>
        <div className="text-right">
          <span className="text-2xl font-extrabold text-cyan">{route.score}</span>
          <span className="text-sm text-gray-500">/100 score</span>
        </div>
      </div>

      {recommended && savedMins && savedMins > 0 && (
        <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 mb-4">
          Recommended because this route has lower crowd density and saves approximately{' '}
          <strong>{savedMins} minutes</strong> compared with alternatives.
        </p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-sm mb-4">
        <div className="bg-gray-50 rounded-xl p-2.5">
          <p className="text-xs text-gray-500">ETA</p>
          <p className="font-bold text-gray-900">{route.duration} min</p>
        </div>
        <div className={`rounded-xl p-2.5 border ${crowdColor}`}>
          <p className="text-xs opacity-80">Crowd</p>
          <p className="font-bold">
            {route.crowd}% ({crowdLabel})
          </p>
        </div>
        <div className="bg-gray-50 rounded-xl p-2.5">
          <p className="text-xs text-gray-500">Traffic Delay</p>
          <p className="font-bold text-gray-900">{route.traffic} min</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-2.5">
          <p className="text-xs text-gray-500">Wait Time</p>
          <p className="font-bold text-gray-900">{route.waiting} min</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-2.5">
          <p className="text-xs text-gray-500">Transfers</p>
          <p className="font-bold text-gray-900">{route.transfers}</p>
        </div>
      </div>

      <div className="flex gap-3">
        <Link
          href="/live"
          className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          View on Live Map
        </Link>
        <Link
          href="/buses"
          className="px-4 py-2 rounded-xl bg-cyan text-white text-sm font-medium hover:bg-cyan/90"
        >
          Select Route & Book Bus
        </Link>
      </div>
    </div>
  );
}

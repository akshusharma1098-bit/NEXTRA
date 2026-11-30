'use client';

import { useState } from 'react';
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
import { Bus, Lock, Megaphone, ShieldCheck, Ticket, Users } from 'lucide-react';
import { buses } from '@/lib/data/buses';
import { CrowdBadge } from '@/components/ui/CrowdBadge';
import { SimulatedBanner } from '@/components/ui/SimulatedBanner';
import { useApp } from '@/lib/context/AppContext';

const BOOKINGS_TREND = [
  { day: 'Mon', bookings: 142 },
  { day: 'Tue', bookings: 168 },
  { day: 'Wed', bookings: 185 },
  { day: 'Thu', bookings: 174 },
  { day: 'Fri', bookings: 210 },
  { day: 'Sat', bookings: 236 },
  { day: 'Sun', bookings: 164 },
];

export default function AdminPage() {
  const { bookings, crowdReports, showToast } = useApp();
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState('nextra2026');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim().length > 0) {
      setUnlocked(true);
      showToast('Admin Portal Unlocked', 'Viewing simulated Kota fleet telemetry.', 'success');
    }
  };

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-3xl bg-white dark:bg-slate-900 p-8 border border-gray-200 dark:border-slate-800 shadow-xl space-y-5 text-center">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-navy text-orange flex items-center justify-center">
            <Lock className="h-7 w-7" />
          </div>
          <div>
            <SimulatedBanner className="mb-2" />
            <h1 className="font-display text-2xl font-black">Operator Admin Gate</h1>
            <p className="text-xs text-gray-500 mt-1">
              Enter demo password (pre-filled: <code>nextra2026</code>) to inspect fleet & reports.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold mb-1">Admin Demo Passcode</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border bg-cream dark:bg-slate-800 px-3.5 py-2.5 text-sm"
              />
            </div>
            <button type="submit" className="w-full rounded-xl bg-orange py-3 text-sm font-bold text-navy hover:bg-orange-light shadow">
              Unlock Operator Dashboard →
            </button>
          </form>
        </div>
      </div>
    );
  }

  const crowdChartData = buses.map((b) => ({
    name: b.code,
    crowd: b.crowdPercent,
    fill: b.crowdPercent < 40 ? '#1F7A6B' : '#F5A31A',
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <SimulatedBanner text="Operator Telemetry • Demo Data" className="mb-2" />
          <h1 className="font-display text-3xl sm:text-4xl font-black flex items-center gap-2">
            <ShieldCheck className="h-8 w-8 text-teal" /> Fleet & Operations Dashboard
          </h1>
        </div>
        <button
          onClick={() => setUnlocked(false)}
          className="rounded-xl border border-gray-200 dark:border-slate-700 px-4 py-2 text-xs font-bold"
        >
          Lock Admin View
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Fleet', value: '4 / 4', sub: '92% On-Time', icon: Bus },
          { label: 'Avg Fleet Crowd', value: '32%', sub: 'Low–Moderate', icon: Users },
          { label: 'Total Bookings', value: String(1279 + bookings.length), sub: `${bookings.length} local demo tickets`, icon: Ticket },
          { label: 'Rider Reports', value: String(crowdReports.length), sub: 'Live map feed', icon: Megaphone },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="rounded-2xl bg-white dark:bg-slate-900 p-5 border border-gray-100 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between text-xs font-bold text-gray-500">
                <span>{kpi.label}</span>
                <Icon className="h-4 w-4 text-orange" />
              </div>
              <div className="font-display text-3xl font-black mt-2">{kpi.value}</div>
              <div className="text-xs text-teal font-semibold mt-1">{kpi.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Charts Row (Matches PDF Slide 11: 22%, 30%, 15%, 62%) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 border border-gray-100 dark:border-slate-800 shadow-sm">
          <h2 className="font-display font-bold text-lg mb-4">Crowd Level by Bus (Demo Data)</h2>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={crowdChartData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} unit="%" />
                <Tooltip />
                <Bar dataKey="crowd" radius={[10, 10, 0, 0]} maxBarSize={60}>
                  {crowdChartData.map((d, i) => (
                    <Cell key={i} fill={d.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 border border-gray-100 dark:border-slate-800 shadow-sm">
          <h2 className="font-display font-bold text-lg mb-4">Bookings Per Day (Simulated Weekly)</h2>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={BOOKINGS_TREND}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="bookings" stroke="#064B73" strokeWidth={3} dot={{ r: 5, fill: '#F5A31A' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Fleet Table */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 border border-gray-100 dark:border-slate-800 shadow-sm overflow-x-auto">
        <h2 className="font-display font-bold text-lg mb-4">Fleet & Seat Occupancy</h2>
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b dark:border-slate-800 text-xs uppercase text-gray-500">
              <th className="py-2 pr-4">Bus</th>
              <th className="py-2 pr-4">Route</th>
              <th className="py-2 pr-4">Free Seats</th>
              <th className="py-2 pr-4">Fare</th>
              <th className="py-2">Crowd Status</th>
            </tr>
          </thead>
          <tbody className="divide-y dark:divide-slate-800">
            {buses.map((b) => (
              <tr key={b.id}>
                <td className="py-3 pr-4 font-bold">{b.name}</td>
                <td className="py-3 pr-4 text-xs text-gray-500">{b.routeSummary}</td>
                <td className="py-3 pr-4 font-semibold">{b.freeSeats} / {b.totalSeats}</td>
                <td className="py-3 pr-4 font-bold">₹{b.demoFare}</td>
                <td className="py-3"><CrowdBadge percent={b.crowdPercent} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bookings & Reports Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 border border-gray-100 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="font-display font-bold text-lg">Recent Bookings ({bookings.length})</h2>
          {bookings.map((bk) => (
            <div key={bk.id} className="rounded-xl bg-cream dark:bg-slate-800 p-3 text-xs flex justify-between items-center">
              <div>
                <div className="font-bold">{bk.fromStop} → {bk.toStop} ({bk.busId})</div>
                <div className="text-gray-500">{bk.passengerName} • Seat {bk.seat} • {bk.id}</div>
              </div>
              <span className="font-bold text-teal">{bk.status}</span>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 border border-gray-100 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="font-display font-bold text-lg">Live Crowd Reports Feed ({crowdReports.length})</h2>
          {crowdReports.map((rep) => (
            <div key={rep.id} className="rounded-xl bg-cream dark:bg-slate-800 p-3 text-xs space-y-1">
              <div className="flex justify-between font-bold">
                <span>{rep.busId} @ {rep.stopName}</span>
                <span className="text-gray-400">{rep.timestamp}</span>
              </div>
              <div className="text-orange font-semibold">Crowd: {rep.crowdLevel} • Traffic: {rep.trafficLevel}</div>
              <p className="text-gray-600 dark:text-gray-300">{rep.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useApp } from '@/context/AppContext';
import { Users, Bus, CalendarCheck, MessageSquare, Activity, Route } from 'lucide-react';

export default function AdminPage() {
  const { buses, bookings, reports } = useApp();

  const stats = [
    { label: 'Total Users', value: '1,284', icon: Users },
    { label: 'Active Journeys', value: '86', icon: Activity },
    { label: 'Total Bookings', value: String(24 + bookings.length), icon: CalendarCheck },
    { label: 'Active EV Buses', value: String(buses.filter((b) => b.fuelType === 'e-bus').length), icon: Bus },
    { label: 'Crowd Reports', value: String(reports.length), icon: MessageSquare },
    { label: 'Routes Monitored', value: '12', icon: Route },
  ];

  return (
    <section className="space-y-6 py-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">NEXTRA Operations Admin</h1>
          <p className="text-sm text-gray-500">Fleet telemetry, bookings & crowd intelligence overview (Demo Data)</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-cyan/10 text-cyan text-xs font-bold">PROTOTYPE ADMIN</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-xs">
              <Icon size={18} className="text-cyan mb-2" />
              <p className="text-2xl font-extrabold text-gray-900">{s.value}</p>
              <p className="text-xs text-gray-500">{s.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xs space-y-3">
          <h2 className="font-bold text-gray-900">Bus Occupancy Overview</h2>
          {buses.map((b) => {
            const pct = Math.round((b.occupancy / b.seats) * 100);
            return (
              <div key={b.id} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span>{b.name}</span>
                  <span>{b.occupancy}/{b.seats} seats ({pct}%)</span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xs space-y-3">
          <h2 className="font-bold text-gray-900">Recent Crowd Reports</h2>
          {reports.slice(0, 5).map((r) => (
            <div key={r.id} className="flex justify-between items-center text-sm bg-gray-50 p-3 rounded-xl">
              <span>
                <strong>{r.location}</strong> — {r.crowd} crowd, {r.traffic} traffic
              </span>
              <span className="text-xs text-gray-400">{r.timestamp}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

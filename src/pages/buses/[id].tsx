import { useRouter } from 'next/router';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { stops, busRoutes } from '@/data/stops';
import { ArrowLeft, Zap, Fuel, MapPin } from 'lucide-react';

export default function BusDetailsPage() {
  const router = useRouter();
  const { id } = router.query;
  const { buses } = useApp();

  const bus = buses.find((b) => b.id === id) || buses[0];
  const stopList = (busRoutes[bus.id] || [])
    .map((sid) => stops.find((s) => s.id === sid)?.name)
    .filter(Boolean);
  const seatsLeft = bus.seats - bus.occupancy;

  return (
    <section className="max-w-2xl mx-auto py-4 space-y-5">
      <Link href="/buses" className="inline-flex items-center gap-1 text-sm text-cyan hover:underline">
        <ArrowLeft size={14} /> Back to Bus Network
      </Link>

      <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 mb-2">
              {bus.fuelType === 'e-bus' ? <Zap size={12} /> : <Fuel size={12} />}
              {bus.fuelType.toUpperCase()} • PROTOTYPE SCHEDULE
            </span>
            <h1 className="text-2xl font-bold text-gray-900">{bus.name}</h1>
            <p className="text-gray-600">{bus.route}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Ticket Fare</p>
            <p className="text-2xl font-extrabold text-cyan">₹{bus.fare}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-sm">
          <div className="bg-gray-50 p-3 rounded-xl">
            <p className="text-xs text-gray-500">Departure</p>
            <p className="font-bold text-gray-900">{bus.departure}</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl">
            <p className="text-xs text-gray-500">Live Crowd</p>
            <p className="font-bold text-gray-900">{bus.crowd}%</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl">
            <p className="text-xs text-gray-500">Available Seats</p>
            <p className="font-bold text-emerald">{seatsLeft} / {bus.seats}</p>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase text-gray-500 mb-2">Route Stops</h2>
          <div className="flex flex-wrap items-center gap-2">
            {stopList.map((s, idx) => (
              <span key={s} className="inline-flex items-center gap-1 text-sm bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-xl">
                <MapPin size={13} className="text-cyan" />
                {s}
                {idx < stopList.length - 1 && <span className="text-gray-400 ml-1">→</span>}
              </span>
            ))}
          </div>
        </div>

        <Link
          href={`/booking?busId=${bus.id}`}
          className="block w-full text-center py-3.5 rounded-xl bg-cyan text-white font-semibold hover:bg-cyan/90 transition"
        >
          Book Your Seat
        </Link>
      </div>
    </section>
  );
}

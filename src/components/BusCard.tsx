import React from 'react';
import Link from 'next/link';
import { Bus } from '@/context/AppContext';
import { useLocale } from '@/context/LocaleContext';
import { Zap, Fuel, Clock, Users } from 'lucide-react';

export default function BusCard({ bus }: { bus: Bus }) {
  const { locale } = useLocale();
  const t = (en: string, hi: string) => (locale === 'en' ? en : hi);
  const seatsLeft = bus.seats - bus.occupancy;

  return (
    <div className="border border-gray-200 rounded-2xl p-5 shadow-xs hover:shadow-md transition bg-white">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-gray-900">{bus.name}</h3>
            <span
              className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                bus.fuelType === 'e-bus'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border border-amber-200'
              }`}
            >
              {bus.fuelType === 'e-bus' ? <Zap size={12} /> : <Fuel size={12} />}
              {bus.fuelType === 'e-bus' ? 'E-BUS' : 'DIESEL'}
            </span>
          </div>
          <p className="text-sm text-gray-600 mt-1">{bus.route}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500">{t('Fare', 'किराया')}</p>
          <p className="text-xl font-extrabold text-cyan">₹{bus.fare}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 my-4 text-sm">
        <div className="bg-gray-50 rounded-xl p-2.5">
          <p className="text-xs text-gray-500 flex items-center gap-1">
            <Clock size={12} /> {t('Departure', 'प्रस्थान')}
          </p>
          <p className="font-semibold text-gray-900">{bus.departure}</p>
          {bus.delayMinutes > 0 ? (
            <p className="text-xs text-red-600 font-medium">
              +{bus.delayMinutes} {t('min delay', 'मिनट देरी')}
            </p>
          ) : (
            <p className="text-xs text-emerald-600 font-medium">{t('On time', 'समय पर')}</p>
          )}
        </div>
        <div className="bg-gray-50 rounded-xl p-2.5">
          <p className="text-xs text-gray-500 flex items-center gap-1">
            <Users size={12} /> {t('Crowd', 'भीड़')}
          </p>
          <p className="font-semibold text-gray-900">{bus.crowd}%</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-2.5">
          <p className="text-xs text-gray-500">{t('Seats Left', 'खाली सीटें')}</p>
          <p className="font-bold text-emerald-700">{seatsLeft} / {bus.seats}</p>
        </div>
      </div>

      <div className="flex gap-3">
        <Link
          href={`/buses/${bus.id}`}
          className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          {t('View Details', 'विवरण देखें')}
        </Link>
        <Link
          href={`/booking?busId=${bus.id}`}
          className="px-4 py-2 rounded-xl bg-cyan text-white text-sm font-medium hover:bg-cyan/90"
        >
          {t('Book Seat', 'सीट बुक करें')}
        </Link>
      </div>
    </div>
  );
}

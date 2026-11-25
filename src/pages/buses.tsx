import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import BusCard from '@/components/BusCard';
import { useLocale } from '@/context/LocaleContext';

export default function BusesPage() {
  const { buses } = useApp();
  const { locale } = useLocale();
  const t = (en: string, hi: string) => (locale === 'en' ? en : hi);
  const [fuelFilter, setFuelFilter] = useState<'all' | 'e-bus' | 'diesel'>('all');

  const filtered = buses.filter((b) => (fuelFilter === 'all' ? true : b.fuelType === fuelFilter));

  return (
    <section className="max-w-3xl mx-auto py-4 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            {t('EV & City Bus Network', 'ई-बस और सिटी बस नेटवर्क')}
          </h1>
          <p className="text-sm text-gray-500">
            {t('Prototype demo schedules • Check live seat availability & delays', 'प्रोटोटाइप डेमो शेड्यूल • खाली सीटें और देरी अलर्ट देखें')}
          </p>
        </div>

        <div className="flex gap-2 bg-white p-1 rounded-xl border border-gray-200">
          {(['all', 'e-bus', 'diesel'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFuelFilter(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition ${
                fuelFilter === type ? 'bg-cyan text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {type === 'all' ? t('All', 'सभी') : type}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((bus) => (
          <BusCard key={bus.id} bus={bus} />
        ))}
      </div>
    </section>
  );
}

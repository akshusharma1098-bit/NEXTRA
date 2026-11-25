import React, { useState } from 'react';
import { stops, busRoutes } from '@/data/stops';
import { useApp } from '@/context/AppContext';
import { useLocale } from '@/context/LocaleContext';
import { Search, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function StopSearchPage() {
  const { locale } = useLocale();
  const t = (en: string, hi: string) => (locale === 'en' ? en : hi);
  const { buses } = useApp();
  const [query, setQuery] = useState('');

  const matches = stops.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <section className="max-w-2xl mx-auto py-4 space-y-5">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          {t('Nearby Bus Stop Search', 'आस-पास के बस स्टॉप खोजें')}
        </h1>
        <p className="text-sm text-gray-500">
          {t('Find which bus arrives at any stop in Kota', 'जानें किस स्टॉप से कौन-सी बस मिलेगी')}
        </p>
      </div>

      <div className="relative">
        <Search size={18} className="absolute left-3.5 top-3.5 text-gray-400" />
        <input
          className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 bg-white shadow-xs focus:outline-none focus:ring-2 focus:ring-cyan"
          placeholder={t('Search stop (e.g. Talwandi, Kunhadi)…', 'स्टॉप का नाम लिखें (जैसे Talwandi)…')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="space-y-3">
        {matches.map((stop) => {
          const servingBuses = Object.entries(busRoutes)
            .filter(([, stopIds]) => stopIds.includes(stop.id))
            .map(([busId]) => buses.find((b) => b.id === busId))
            .filter(Boolean);

          return (
            <div key={stop.id} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-xs">
              <div className="flex items-center gap-2 font-bold text-gray-900">
                <MapPin size={16} className="text-cyan" />
                {stop.name}
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {servingBuses.length > 0 ? (
                  servingBuses.map((bus) => (
                    <Link
                      key={bus!.id}
                      href={`/buses/${bus!.id}`}
                      className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan/10 text-cyan hover:bg-cyan/20"
                    >
                      {bus!.id} ({bus!.departure})
                    </Link>
                  ))
                ) : (
                  <span className="text-xs text-gray-400">
                    {t('Feeder shuttle available', 'फ़ीडर शटल उपलब्ध')}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

import { timetable } from '@/data/timetable';
import { useLocale } from '@/context/LocaleContext';
import { WifiOff, Clock } from 'lucide-react';

export default function TimetablePage() {
  const { locale } = useLocale();
  const t = (en: string, hi: string) => (locale === 'en' ? en : hi);

  return (
    <section className="max-w-2xl mx-auto py-4 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            {t('Offline Bus Timetable', 'ऑफ़लाइन बस समय सारणी')}
          </h1>
          <p className="text-sm text-gray-500">
            {t('Cached locally — works even without internet connection', 'लोकल डेटा — बिना नेटवर्क के भी काम करता है')}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
          <WifiOff size={14} /> OFFLINE READY
        </span>
      </div>

      <div className="space-y-4">
        {timetable.map((item) => (
          <div key={item.route} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs">
            <h2 className="font-bold text-cyan text-lg mb-3 flex items-center gap-2">
              <Clock size={18} /> {item.route}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {item.stops.map((stop, idx) => (
                <div key={stop} className="bg-gray-50 rounded-xl p-2.5 text-sm">
                  <p className="font-semibold text-gray-900">{stop}</p>
                  <p className="text-xs text-cyan font-bold mt-0.5">{item.times[idx]}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

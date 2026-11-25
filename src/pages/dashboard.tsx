import { useState } from 'react';
import { useRouter } from 'next/router';
import { locations } from '@/data/mock';
import { useLocale } from '@/context/LocaleContext';
import FareCalculator from '@/components/FareCalculator';
import { Navigation, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const { locale } = useLocale();
  const t = (en: string, hi: string) => (locale === 'en' ? en : hi);
  const [from, setFrom] = useState('Talwandi');
  const [to, setTo] = useState('Kota Junction');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push({ pathname: '/routes', query: { from, to } });
  };

  return (
    <section className="max-w-2xl mx-auto py-6 space-y-6">
      <div className="bg-white rounded-3xl border border-gray-200 p-6 md:p-8 shadow-sm">
        <p className="text-sm font-semibold text-cyan uppercase tracking-wide">
          {t('Good evening', 'शुभ संध्या')}
        </p>
        <h1 className="text-3xl font-bold text-gray-900 mt-1 mb-6">
          {t('Where are you going?', 'आप कहाँ जा रहे हैं?')}
        </h1>

        <form onSubmit={handleSearch} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
              {t('FROM', 'कहाँ से')}
            </label>
            <select
              className="w-full border border-gray-200 rounded-xl p-3 bg-gray-50 text-gray-900 font-medium"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}, Kota
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
              {t('TO', 'कहाँ तक')}
            </label>
            <select
              className="w-full border border-gray-200 rounded-xl p-3 bg-gray-50 text-gray-900 font-medium"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}, Kota
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-cyan text-white font-semibold rounded-xl hover:bg-cyan/90 transition shadow-sm"
          >
            <Navigation size={18} />
            {t('Find Best Route', 'सबसे अच्छा मार्ग खोजें')}
            <ArrowRight size={18} />
          </button>
        </form>
      </div>

      <FareCalculator />
    </section>
  );
}

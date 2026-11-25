import React, { useState } from 'react';
import { useLocale } from '@/context/LocaleContext';
import { Calculator } from 'lucide-react';

export default function FareCalculator() {
  const { locale } = useLocale();
  const t = (en: string, hi: string) => (locale === 'en' ? en : hi);
  const [distance, setDistance] = useState(6);
  const baseFare = 10;
  const farePerKm = 2.5;
  const fare = distance > 0 ? baseFare + distance * farePerKm : 0;

  return (
    <div className="border border-gray-200 rounded-2xl p-5 shadow-xs bg-white text-left">
      <div className="flex items-center gap-2 mb-3">
        <Calculator size={20} className="text-cyan" />
        <h3 className="text-lg font-semibold text-gray-900">
          {t('Fare Calculator', 'किराया कैलकुलेटर')}
        </h3>
      </div>
      <div className="flex items-center gap-3">
        <input
          type="number"
          min={0}
          max={100}
          className="border border-gray-200 rounded-xl px-3 py-2 w-28 text-gray-900 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-cyan"
          value={distance}
          onChange={(e) => setDistance(Math.max(0, Number(e.target.value)))}
        />
        <span className="text-sm text-gray-600 font-medium">{t('km', 'किमी')}</span>
        <div className="ml-auto text-right">
          <p className="text-xs text-gray-500">{t('Estimated Fare', 'अनुमानित किराया')}</p>
          <p className="text-xl font-bold text-emerald">₹{fare.toFixed(0)}</p>
        </div>
      </div>
    </div>
  );
}

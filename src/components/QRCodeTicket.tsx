import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Booking } from '@/context/AppContext';
import { useLocale } from '@/context/LocaleContext';

export default function QRCodeTicket({ booking }: { booking: Booking }) {
  const { locale } = useLocale();
  const t = (en: string, hi: string) => (locale === 'en' ? en : hi);
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    const payload = JSON.stringify({
      id: booking.id,
      bus: booking.busId,
      seat: booking.seat,
      passenger: booking.passenger.name,
    });
    QRCode.toDataURL(payload, { margin: 1, width: 180 }).then(setDataUrl).catch(() => {});
  }, [booking]);

  return (
    <div className="text-center p-4 bg-gray-50 rounded-2xl border border-gray-200">
      <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
        {t('Digital Gate Pass', 'डिजिटल गेट पास')}
      </p>
      {dataUrl ? (
        <img src={dataUrl} alt="QR Ticket" className="mx-auto rounded-lg shadow-xs" />
      ) : (
        <p className="text-sm text-gray-500">{t('Generating QR…', 'QR बन रहा है…')}</p>
      )}
      <p className="mt-2 text-xs text-gray-600">
        {t('Scan this QR at bus boarding gate', 'बस बोर्डिंग गेट पर यह QR स्कैन करें')}
      </p>
    </div>
  );
}

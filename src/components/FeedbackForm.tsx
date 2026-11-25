import React, { useState } from 'react';
import { useLocale } from '@/context/LocaleContext';
import { MessageSquareWarning, X } from 'lucide-react';

export default function FeedbackForm() {
  const { locale } = useLocale();
  const t = (en: string, hi: string) => (locale === 'en' ? en : hi);
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState('Late Bus');
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const existing = JSON.parse(localStorage.getItem('nextra_feedback') ?? '[]');
      localStorage.setItem(
        'nextra_feedback',
        JSON.stringify([...existing, { category, text, date: new Date().toISOString() }])
      );
    } catch {}
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setOpen(false);
      setText('');
    }, 1500);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 transition"
      >
        <MessageSquareWarning size={16} className="text-cyan" />
        <span className="hidden sm:inline">{t('Feedback', 'शिकायत / सुझाव')}</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 shadow-xl max-w-md w-full border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">
                {t('Feedback & Complaint', 'प्रतिक्रिया / शिकायत')}
              </h3>
              <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            {submitted ? (
              <div className="p-4 rounded-xl bg-emerald-50 text-emerald-700 text-center font-medium">
                {t('Thank you! Your feedback has been recorded.', 'धन्यवाद! आपकी प्रतिक्रिया दर्ज कर ली गई है।')}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('Issue Category', 'समस्या का प्रकार')}
                  </label>
                  <select
                    className="w-full border border-gray-200 rounded-xl p-2.5 text-sm bg-gray-50"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="Late Bus">{t('Late Bus / Delay', 'देर से बस')}</option>
                    <option value="Cleanliness">{t('Cleanliness / Safai', 'सफ़ाई')}</option>
                    <option value="Driver Behaviour">{t('Driver Behaviour', 'ड्राइवर का व्यवहार')}</option>
                    <option value="Suggestion">{t('General Suggestion', 'सुझाव')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('Details', 'विवरण')}
                  </label>
                  <textarea
                    required
                    className="w-full border border-gray-200 rounded-xl p-2.5 text-sm bg-gray-50"
                    rows={3}
                    placeholder={t('Describe the issue or bus number…', 'समस्या या बस नंबर लिखें…')}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200"
                  >
                    {t('Cancel', 'रद्द करें')}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-cyan text-white text-sm font-medium hover:bg-cyan/90"
                  >
                    {t('Submit', 'जमा करें')}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

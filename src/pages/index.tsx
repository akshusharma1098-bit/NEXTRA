import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import FareCalculator from '@/components/FareCalculator';
import { ArrowRight, Brain, Users, TrendingUp, Ticket, MapPin, Clock } from 'lucide-react';

export default function Home() {
  const { locale } = useLocale();
  const t = (en: string, hi: string) => (locale === 'en' ? en : hi);

  const features = [
    {
      href: '/dashboard',
      icon: Brain,
      title: t('AI Route Intelligence', 'AI मार्ग बुद्धिमत्ता'),
      desc: t(
        'Compares routes by travel time, crowd density, traffic, and transfers.',
        'यात्रा समय, भीड़, ट्रैफ़िक और ट्रांसफ़र के आधार पर मार्गों की तुलना करता है।'
      ),
    },
    {
      href: '/live',
      icon: Users,
      title: t('Live Crowd & Bus Map', 'लाइव भीड़ और बस मैप'),
      desc: t(
        'Track buses live on the Kota map with traffic colors and crowd reports.',
        'कोटा मैप पर बसें, ट्रैफ़िक और भीड़ लाइव देखें।'
      ),
    },
    {
      href: '/predict',
      icon: TrendingUp,
      title: t('Crowd Prediction', 'भीड़ का पूर्वानुमान'),
      desc: t(
        'Predicts future crowd levels 15–30 minutes ahead before you board.',
        'सफर से पहले 15–30 मिनट आगे की भीड़ का अनुमान लगाता है।'
      ),
    },
    {
      href: '/buses',
      icon: Ticket,
      title: t('Smart Seat & QR Booking', 'स्मार्ट सीट और QR बुकिंग'),
      desc: t(
        'Check empty seats, reserve your seat, and get an instant QR gate pass.',
        'खाली सीटें देखें, सीट बुक करें और तुरंत QR टिकट पाएं।'
      ),
    },
  ];

  return (
    <div className="space-y-20 py-4">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-white border border-gray-200 p-8 sm:p-12 lg:p-16 shadow-sm">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 text-cyan text-xs font-bold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
              AI-POWERED SMART MOBILITY • KOTA PROTOTYPE
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
              NEXTRA
            </h1>
            <p className="text-xl sm:text-2xl font-semibold text-cyan leading-snug">
              {t(
                'Predict Your Journey. Avoid the Crowd. Move Smarter.',
                'अपनी यात्रा का अनुमान लगाएँ। भीड़ से बचें। स्मार्ट बनें।'
              )}
            </p>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl">
              {t(
                'An AI-powered mobility platform that helps commuters choose faster, less crowded, and more reliable public transport routes.',
                'एक AI-संचालित मोबिलिटी प्लेटफ़ॉर्म जो यात्रियों को तेज़, कम भीड़ वाले और भरोसेमंद सार्वजनिक परिवहन मार्ग चुनने में मदद करता है।'
              )}
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-cyan text-white font-semibold hover:bg-cyan/90 transition shadow-sm"
              >
                {t('Find My Route', 'मेरा मार्ग खोजें')}
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/live"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-emerald text-white font-semibold hover:bg-emerald/90 transition shadow-sm"
              >
                {t('Explore Live Mobility', 'लाइव मैप देखें')}
              </Link>
            </div>
          </div>

          {/* Animated SVG Kota Transit Mesh */}
          <div className="relative h-72 sm:h-80 rounded-2xl bg-slate-50 border border-gray-200 p-5 overflow-hidden">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
              <span className="font-semibold text-gray-700 tracking-wide">KOTA LIVE TRANSIT MESH</span>
              <span className="inline-flex items-center gap-1.5 text-emerald font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald animate-ping" />
                SIMULATED LIVE
              </span>
            </div>

            <svg viewBox="0 0 420 220" className="w-full h-full">
              <defs>
                <pattern id="hero-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#e2e8f0" strokeWidth="0.8" />
                </pattern>
              </defs>
              <rect width="420" height="220" fill="url(#hero-grid)" rx="12" />

              {/* Animated Route 1 (Green - Clear) */}
              <path
                id="route-green"
                d="M 35 175 Q 150 130 225 95 T 375 42"
                fill="none"
                stroke="#10b981"
                strokeWidth="3.5"
                strokeDasharray="8 6"
              >
                <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1.8s" repeatCount="indefinite" />
              </path>

              {/* Animated Route 2 (Cyan - Moderate) */}
              <path
                id="route-cyan"
                d="M 55 45 Q 165 85 245 140 T 365 170"
                fill="none"
                stroke="#0891b2"
                strokeWidth="3.5"
                strokeDasharray="8 6"
              >
                <animate attributeName="stroke-dashoffset" from="0" to="28" dur="2.2s" repeatCount="indefinite" />
              </path>

              {/* Pulsing Radar Nodes */}
              {[
                { cx: 35, cy: 175, label: 'Talwandi', lx: 18, ly: 198, color: '#0891b2' },
                { cx: 225, cy: 95, label: 'Aerodrome', lx: 196, ly: 76, color: '#0891b2' },
                { cx: 375, cy: 42, label: 'Kota Junction', lx: 305, ly: 28, color: '#10b981' },
                { cx: 55, cy: 45, label: 'Kunhadi', lx: 36, ly: 32, color: '#0891b2' },
                { cx: 365, cy: 170, label: 'City Mall', lx: 325, ly: 194, color: '#0891b2' },
              ].map((node) => (
                <g key={node.label}>
                  <circle cx={node.cx} cy={node.cy} r="6" fill="none" stroke={node.color} strokeWidth="1.5" opacity="0.6">
                    <animate attributeName="r" values="6;16;6" dur="3s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.7;0;0.7" dur="3s" repeatCount="indefinite" />
                  </circle>
                  <circle cx={node.cx} cy={node.cy} r="5.5" fill="#ffffff" stroke={node.color} strokeWidth="2.5" />
                  <text x={node.lx} y={node.ly} fontSize="10" fontWeight="600" fill="#334155">
                    {node.label}
                  </text>
                </g>
              ))}

              {/* Moving EV-01 Bus along Green Route */}
              <g>
                <circle r="8" fill="#10b981" stroke="#ffffff" strokeWidth="2">
                  <animateMotion dur="7s" repeatCount="indefinite" path="M 35 175 Q 150 130 225 95 T 375 42" />
                </circle>
                <text fontSize="7" fontWeight="bold" fill="#ffffff" textAnchor="middle" dy="2.5">
                  EV
                  <animateMotion dur="7s" repeatCount="indefinite" path="M 35 175 Q 150 130 225 95 T 375 42" />
                </text>
              </g>

              {/* Moving EV-07 Bus along Cyan Route */}
              <g>
                <circle r="8" fill="#0891b2" stroke="#ffffff" strokeWidth="2">
                  <animateMotion dur="8.5s" repeatCount="indefinite" path="M 55 45 Q 165 85 245 140 T 365 170" />
                </circle>
                <text fontSize="7" fontWeight="bold" fill="#ffffff" textAnchor="middle" dy="2.5">
                  07
                  <animateMotion dur="8.5s" repeatCount="indefinite" path="M 55 45 Q 165 85 245 140 T 365 170" />
                </text>
              </g>

              {/* Floating Live Crowd Badge */}
              <g>
                <rect x="255" y="102" width="76" height="22" rx="11" fill="#ffffff" stroke="#10b981" strokeWidth="1.5" />
                <text x="293" y="116" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#047857">
                  22% LOW CROWD
                </text>
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values="0,0; 0,-5; 0,0"
                  dur="3.5s"
                  repeatCount="indefinite"
                />
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* Solution Feature Cards */}
      <section className="space-y-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {t('Smart Mobility Features', 'स्मार्ट मोबिलिटी सुविधाएँ')}
          </h2>
          <p className="text-gray-500 mt-2">
            {t(
              'Everything commuters need to plan, track, and book comfortable city rides.',
              'आरामदायक शहर यात्रा की योजना, ट्रैकिंग और बुकिंग के लिए सब कुछ एक जगह।'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Link
                key={f.href}
                href={f.href}
                className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-xs hover:shadow-md hover:border-cyan/50 transition"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan/10 text-cyan flex items-center justify-center mb-4 group-hover:scale-105 transition">
                  <Icon size={22} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Quick Tools Row */}
      <section className="grid md:grid-cols-3 gap-6 items-stretch">
        <Link
          href="/stop-search"
          className="rounded-2xl border border-gray-200 bg-white p-6 hover:shadow-md transition flex flex-col justify-between"
        >
          <div>
            <MapPin size={22} className="text-cyan mb-3" />
            <h3 className="font-bold text-gray-900">{t('Nearby Bus Stop Search', 'आस-पास के बस स्टॉप')}</h3>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              {t('Find which bus arrives at your nearest stop.', 'अपने नजदीकी स्टॉप पर आने वाली बसें देखें।')}
            </p>
          </div>
          <span className="text-sm font-semibold text-cyan mt-5 inline-flex items-center gap-1">
            {t('Search Stops', 'स्टॉप खोजें')} <ArrowRight size={14} />
          </span>
        </Link>

        <Link
          href="/timetable"
          className="rounded-2xl border border-gray-200 bg-white p-6 hover:shadow-md transition flex flex-col justify-between"
        >
          <div>
            <Clock size={22} className="text-emerald mb-3" />
            <h3 className="font-bold text-gray-900">{t('Offline Timetable', 'ऑफ़लाइन समय सारणी')}</h3>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              {t('Access Kota bus schedules even without internet.', 'बिना इंटरनेट के भी कोटा बस शेड्यूल देखें।')}
            </p>
          </div>
          <span className="text-sm font-semibold text-emerald mt-5 inline-flex items-center gap-1">
            {t('View Schedule', 'शेड्यूल देखें')} <ArrowRight size={14} />
          </span>
        </Link>

        <FareCalculator />
      </section>
    </div>
  );
}

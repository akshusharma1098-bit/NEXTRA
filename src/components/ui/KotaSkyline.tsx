'use client';

import { motion } from 'framer-motion';

export function KotaSkyline({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-full overflow-hidden pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        preserveAspectRatio="none"
      >
        {/* Subtle Kota Garh Palace & Chambal River silhouette */}
        <path
          d="M0 140 L0 105 L40 105 L40 85 L55 72 L70 85 L70 105 L110 105 L110 92 L145 92 L145 108 L200 108 L200 75 L220 55 L240 75 L240 62 L265 44 L290 62 L290 75 L310 55 L330 75 L330 108 L400 108 L400 88 L455 88 L455 110 L530 110 L530 78 L560 78 L560 64 L590 64 L590 78 L620 78 L620 112 L710 112 L710 84 L745 84 L745 112 L840 112 L840 72 L860 56 L880 72 L880 58 L905 40 L930 58 L930 72 L950 56 L970 72 L970 112 L1060 112 L1060 90 L1130 90 L1130 108 L1210 108 L1210 80 L1245 65 L1280 80 L1280 108 L1350 108 L1350 92 L1400 92 L1400 108 L1440 108 L1440 140 Z"
          fill="currentColor"
          fillOpacity="0.14"
        />
        {/* Chambal Hanging Bridge / River wave */}
        <path
          d="M0 138 Q 180 128, 360 138 T 720 138 T 1080 138 T 1440 138 L 1440 160 L 0 160 Z"
          fill="#1F7A6B"
          fillOpacity="0.22"
        />
        <line x1="0" y1="126" x2="1440" y2="126" stroke="#F5A31A" strokeWidth="2" strokeDasharray="10 8" strokeOpacity="0.55" />
      </svg>

      {/* Animated EV Bus driving across skyline */}
      <motion.div
        initial={{ x: '-10%' }}
        animate={{ x: '108%' }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-[26px] left-0"
      >
        <svg width="56" height="26" viewBox="0 0 56 26" fill="none">
          <rect x="2" y="3" width="50" height="17" rx="4" fill="#064B73" stroke="#F5A31A" strokeWidth="1.5" />
          <rect x="6" y="6" width="9" height="6" rx="1" fill="#FFF9EC" />
          <rect x="18" y="6" width="9" height="6" rx="1" fill="#FFF9EC" />
          <rect x="30" y="6" width="9" height="6" rx="1" fill="#FFF9EC" />
          <rect x="42" y="6" width="7" height="7" rx="1" fill="#F5A31A" />
          <circle cx="13" cy="21" r="3.5" fill="#0B1B2E" stroke="#FFF9EC" strokeWidth="1" />
          <circle cx="41" cy="21" r="3.5" fill="#0B1B2E" stroke="#FFF9EC" strokeWidth="1" />
        </svg>
      </motion.div>
    </div>
  );
}

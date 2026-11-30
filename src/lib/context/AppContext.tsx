'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Locale, translations } from '@/lib/i18n/translations';

export interface BookingRecord {
  id: string;
  busId: string;
  busName: string;
  fromStop: string;
  toStop: string;
  dateTime: string;
  seat: string;
  passengerName: string;
  passengerPhone: string;
  fare: number;
  paymentMethod: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface CrowdReport {
  id: string;
  busId: string;
  stopName: string;
  crowdLevel: 'Low' | 'Moderate' | 'High';
  trafficLevel: 'Clear' | 'Slow' | 'Heavy';
  note: string;
  timestamp: string;
  lat: number;
  lng: number;
}

export interface UserProfile {
  isLoggedIn: boolean;
  name: string;
  phone: string;
  savedLocations: { label: string; stopName: string }[];
}

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: 'default' | 'success' | 'warning';
}

export interface DemoStep {
  step: number;
  path: string;
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  highlightSelector?: string;
}

export const DEMO_STEPS: DemoStep[] = [
  {
    step: 0,
    path: '/',
    title: '1. Welcome to NEXTRA',
    titleHi: '1. NEXTRA में स्वागत है',
    description: 'AI-powered smart public-bus platform for Kota, Rajasthan. Let’s walk through a real student commute from Talwandi to Kota Junction.',
    descriptionHi: 'कोटा, राजस्थान के लिए AI स्मार्ट बस प्लेटफ़ॉर्म। आइए तलवंडी से कोटा जंक्शन तक की यात्रा देखें।',
  },
  {
    step: 1,
    path: '/dashboard?from=talwandi&to=kota-junction&time=morning',
    title: '2. AI Route Comparison',
    titleHi: '2. AI रूट तुलना',
    description: 'Comparing 3 routes from Talwandi to Kota Junction using Explainable AI weights: Time (40%), Crowd (30%), Traffic (20%), Transfers (10%).',
    descriptionHi: 'समय (40%), भीड़ (30%), ट्रैफ़िक (20%) और ट्रांसफ़र (10%) के आधार पर 3 रूट की तुलना।',
  },
  {
    step: 2,
    path: '/predict?stop=talwandi&period=morning',
    title: '3. 15–30 Min Crowd Forecast',
    titleHi: '3. 15–30 मिनट भीड़ अनुमान',
    description: 'At Talwandi, crowd rises from 22% Now to 31% (+15 min) and 47% (+30 min). NEXTRA advises leaving 15 minutes earlier.',
    descriptionHi: 'तलवंडी पर भीड़ अभी 22% से बढ़कर 30 मिनट में 47% हो जाएगी। 15 मिनट पहले निकलने की सलाह।',
  },
  {
    step: 3,
    path: '/live',
    title: '4. Live Kota Bus Map',
    titleHi: '4. लाइव कोटा बस मैप',
    description: '4 simulated buses (EV-01, EV-07, EV-12, DL-04) moving across Kota with traffic-colored corridors and live rider crowd reports.',
    descriptionHi: 'कोटा में 4 सिमुलेटेड बसें, ट्रैफ़िक रंग और लाइव यात्री रिपोर्ट के साथ।',
  },
  {
    step: 4,
    path: '/booking?bus=EV-01&from=Talwandi&to=Kota%20Junction&seat=A12',
    title: '5. Reserve Seat & QR Pass',
    titleHi: '5. सीट आरक्षण और QR पास',
    description: 'Pick seat A12 on EV-01 (₹20), complete simulated UPI checkout, and get an instant downloadable QR boarding pass.',
    descriptionHi: 'EV-01 पर सीट A12 चुनें (₹20), सिमुलेटेड UPI से भुगतान करें और तुरंत QR पास पाएं।',
  },
];

const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: 'NXT-2026-8412',
    busId: 'EV-01',
    busName: 'EV-01 — City Centre Line',
    fromStop: 'Talwandi',
    toStop: 'Kota Junction',
    dateTime: 'Today, 10:15 AM',
    seat: 'A12',
    passengerName: 'Santosh Kumar',
    passengerPhone: '+91 98765 43210',
    fare: 20,
    paymentMethod: 'UPI (Simulated)',
    status: 'Confirmed',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'NXT-2026-7903',
    busId: 'EV-07',
    busName: 'EV-07 — Coaching Corridor',
    fromStop: 'Kota Junction',
    toStop: 'Talwandi',
    dateTime: 'Yesterday, 05:20 PM',
    seat: 'B4',
    passengerName: 'Santosh Kumar',
    passengerPhone: '+91 98765 43210',
    fare: 25,
    paymentMethod: 'UPI (Simulated)',
    status: 'Completed',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

const INITIAL_REPORTS: CrowdReport[] = [
  {
    id: 'rep-1',
    busId: 'DL-04',
    stopName: 'Talwandi',
    crowdLevel: 'Moderate',
    trafficLevel: 'Slow',
    note: 'Morning coaching batch exit near Talwandi circle.',
    timestamp: '4 min ago',
    lat: 25.1462,
    lng: 75.8473,
  },
  {
    id: 'rep-2',
    busId: 'EV-01',
    stopName: 'Aerodrome Circle',
    crowdLevel: 'Low',
    trafficLevel: 'Clear',
    note: 'Smooth signal flow, plenty of window seats open.',
    timestamp: '9 min ago',
    lat: 25.1636,
    lng: 75.8453,
  },
  {
    id: 'rep-3',
    busId: 'EV-12',
    stopName: 'Landmark City',
    crowdLevel: 'Low',
    trafficLevel: 'Clear',
    note: 'Bus on time towards Kota Junction.',
    timestamp: '14 min ago',
    lat: 25.2041,
    lng: 75.8265,
  },
];

const DEFAULT_USER: UserProfile = {
  isLoggedIn: true,
  name: 'Santosh Kumar',
  phone: '+91 98765 43210',
  savedLocations: [
    { label: 'Home / Hostel', stopName: 'Talwandi' },
    { label: 'Railway Station', stopName: 'Kota Junction' },
    { label: 'Coaching Hub', stopName: 'Rajiv Gandhi Nagar' },
  ],
};

interface AppContextValue {
  locale: Locale;
  toggleLocale: () => void;
  t: (typeof translations)['en'] | (typeof translations)['hi'];
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  user: UserProfile;
  loginUser: (phone: string, name?: string) => void;
  logoutUser: () => void;
  addSavedLocation: (label: string, stopName: string) => void;
  bookings: BookingRecord[];
  addBooking: (b: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>) => BookingRecord;
  cancelBooking: (id: string) => void;
  crowdReports: CrowdReport[];
  addCrowdReport: (r: Omit<CrowdReport, 'id' | 'timestamp'>) => void;
  toasts: ToastItem[];
  showToast: (title: string, description?: string, variant?: ToastItem['variant']) => void;
  dismissToast: (id: string) => void;
  demoActive: boolean;
  demoStepIndex: number;
  startDemo: () => void;
  stopDemo: () => void;
  nextDemoStep: () => void;
  prevDemoStep: () => void;
  resetDemo: () => void;
  showSplash: boolean;
  dismissSplash: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [locale, setLocale] = useState<Locale>('en');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [user, setUser] = useState<UserProfile>(DEFAULT_USER);
  const [bookings, setBookings] = useState<BookingRecord[]>(INITIAL_BOOKINGS);
  const [crowdReports, setCrowdReports] = useState<CrowdReport[]>(INITIAL_REPORTS);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [demoActive, setDemoActive] = useState(false);
  const [demoStepIndex, setDemoStepIndex] = useState(0);
  const [showSplash, setShowSplash] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('nextra_theme') as 'light' | 'dark' | null;
      if (savedTheme === 'dark') {
        setTheme('dark');
        document.documentElement.classList.add('dark');
      }
      const savedLocale = localStorage.getItem('nextra_locale') as Locale | null;
      if (savedLocale === 'hi' || savedLocale === 'en') setLocale(savedLocale);

      const savedBookings = localStorage.getItem('nextra_bookings');
      if (savedBookings) setBookings(JSON.parse(savedBookings));

      const savedReports = localStorage.getItem('nextra_reports');
      if (savedReports) setCrowdReports(JSON.parse(savedReports));

      const savedUser = localStorage.getItem('nextra_user');
      if (savedUser) setUser(JSON.parse(savedUser));
    } catch {
      // Ignore storage errors in private mode
    }
  }, []);

  const showToast = useCallback(
    (title: string, description?: string, variant: ToastItem['variant'] = 'default') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, title, description, variant }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => {
      const next = prev === 'en' ? 'hi' : 'en';
      try {
        localStorage.setItem('nextra_locale', next);
      } catch {}
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      if (next === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      try {
        localStorage.setItem('nextra_theme', next);
      } catch {}
      return next;
    });
  }, []);

  const loginUser = useCallback(
    (phone: string, name = 'Santosh Kumar') => {
      const nextUser: UserProfile = {
        ...user,
        isLoggedIn: true,
        phone,
        name,
      };
      setUser(nextUser);
      try {
        localStorage.setItem('nextra_user', JSON.stringify(nextUser));
      } catch {}
      showToast('Logged in to NEXTRA', `Welcome, ${name}`, 'success');
    },
    [user, showToast]
  );

  const logoutUser = useCallback(() => {
    const nextUser: UserProfile = { ...user, isLoggedIn: false };
    setUser(nextUser);
    try {
      localStorage.setItem('nextra_user', JSON.stringify(nextUser));
    } catch {}
    showToast('Signed out', 'You can log back in anytime with OTP 123456.');
  }, [user, showToast]);

  const addSavedLocation = useCallback(
    (label: string, stopName: string) => {
      const nextUser: UserProfile = {
        ...user,
        savedLocations: [...user.savedLocations, { label, stopName }],
      };
      setUser(nextUser);
      try {
        localStorage.setItem('nextra_user', JSON.stringify(nextUser));
      } catch {}
      showToast('Location saved', `${label}: ${stopName}`, 'success');
    },
    [user, showToast]
  );

  const addBooking = useCallback(
    (b: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>) => {
      const newRec: BookingRecord = {
        ...b,
        id: `NXT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        status: 'Confirmed',
        createdAt: new Date().toISOString(),
      };
      setBookings((prev) => {
        const next = [newRec, ...prev];
        try {
          localStorage.setItem('nextra_bookings', JSON.stringify(next));
        } catch {}
        return next;
      });
      return newRec;
    },
    []
  );

  const cancelBooking = useCallback(
    (id: string) => {
      setBookings((prev) => {
        const next = prev.map((b) => (b.id === id ? { ...b, status: 'Cancelled' as const } : b));
        try {
          localStorage.setItem('nextra_bookings', JSON.stringify(next));
        } catch {}
        return next;
      });
      showToast('Booking cancelled', `Ticket ${id} marked as cancelled.`, 'warning');
    },
    [showToast]
  );

  const addCrowdReport = useCallback(
    (r: Omit<CrowdReport, 'id' | 'timestamp'>) => {
      const rep: CrowdReport = {
        ...r,
        id: `rep-${Date.now()}`,
        timestamp: 'Just now',
      };
      setCrowdReports((prev) => {
        const next = [rep, ...prev];
        try {
          localStorage.setItem('nextra_reports', JSON.stringify(next));
        } catch {}
        return next;
      });
      showToast('Crowd report published!', `${r.busId} at ${r.stopName} marked ${r.crowdLevel}.`, 'success');
    },
    [showToast]
  );

  // Judge Demo navigation
  const goToDemoStep = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(DEMO_STEPS.length - 1, index));
      setDemoStepIndex(clamped);
      const target = DEMO_STEPS[clamped].path;
      router.push(target);
    },
    [router]
  );

  const startDemo = useCallback(() => {
    setDemoActive(true);
    goToDemoStep(1);
    showToast('Judge Demo Started', 'Use Next/Back or Arrow keys (←/→) to step through.', 'success');
  }, [goToDemoStep, showToast]);

  const stopDemo = useCallback(() => {
    setDemoActive(false);
  }, []);

  const nextDemoStep = useCallback(() => {
    if (demoStepIndex < DEMO_STEPS.length - 1) {
      goToDemoStep(demoStepIndex + 1);
    } else {
      setDemoActive(false);
      showToast('Demo Complete!', 'Ready for judge Q&A.', 'success');
    }
  }, [demoStepIndex, goToDemoStep, showToast]);

  const prevDemoStep = useCallback(() => {
    if (demoStepIndex > 0) {
      goToDemoStep(demoStepIndex - 1);
    }
  }, [demoStepIndex, goToDemoStep]);

  const resetDemo = useCallback(() => {
    setBookings(INITIAL_BOOKINGS);
    setCrowdReports(INITIAL_REPORTS);
    setUser(DEFAULT_USER);
    setDemoStepIndex(0);
    setDemoActive(false);
    try {
      localStorage.removeItem('nextra_bookings');
      localStorage.removeItem('nextra_reports');
      localStorage.removeItem('nextra_user');
    } catch {}
    if (pathname !== '/') router.push('/');
    showToast('Demo Reset', 'All simulated bookings & reports restored to defaults.');
  }, [pathname, router, showToast]);

  // Keyboard shortcuts for Judge Demo Mode (ArrowRight / ArrowLeft / Escape)
  useEffect(() => {
    if (!demoActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextDemoStep();
      else if (e.key === 'ArrowLeft') prevDemoStep();
      else if (e.key === 'Escape') stopDemo();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [demoActive, nextDemoStep, prevDemoStep, stopDemo]);

  // Register Service Worker for offline timetable PWA
  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        locale,
        toggleLocale,
        t: translations[locale],
        theme,
        toggleTheme,
        user,
        loginUser,
        logoutUser,
        addSavedLocation,
        bookings,
        addBooking,
        cancelBooking,
        crowdReports,
        addCrowdReport,
        toasts,
        showToast,
        dismissToast,
        demoActive,
        demoStepIndex,
        startDemo,
        stopDemo,
        nextDemoStep,
        prevDemoStep,
        resetDemo,
        showSplash,
        dismissSplash: () => setShowSplash(false),
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

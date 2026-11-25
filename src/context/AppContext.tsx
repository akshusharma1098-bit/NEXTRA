import React, { createContext, useContext, useEffect, useState } from 'react';
import { buses as initialBuses, routes as initialRoutes } from '@/data/mock';

export type Bus = (typeof initialBuses)[0];
export type Route = (typeof initialRoutes)[0];
export type Booking = {
  id: string;
  busId: string;
  route: string;
  seat: string;
  fare: number;
  passenger: {
    name: string;
    mobile: string;
    email: string;
    boarding: string;
    destination: string;
    date: string;
  };
  status: 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
};

export type CrowdReport = {
  id: string;
  location: string;
  crowd: 'Empty' | 'Low' | 'Moderate' | 'Crowded';
  traffic: 'Clear' | 'Slow' | 'Heavy';
  timestamp: string;
};

type AppState = {
  buses: Bus[];
  bookings: Booking[];
  reports: CrowdReport[];
  lastUpdatedSeconds: number;
  addBooking: (b: Booking) => void;
  cancelBooking: (id: string) => void;
  addReport: (r: Omit<CrowdReport, 'id' | 'timestamp'>) => void;
};

const AppContext = createContext<AppState | undefined>(undefined);

const DEFAULT_REPORTS: CrowdReport[] = [
  {
    id: 'rep-1',
    location: 'Talwandi',
    crowd: 'Low',
    traffic: 'Clear',
    timestamp: '2 mins ago',
  },
  {
    id: 'rep-2',
    location: 'Aerodrome Circle',
    crowd: 'Moderate',
    traffic: 'Slow',
    timestamp: '5 mins ago',
  },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [buses, setBuses] = useState<Bus[]>(initialBuses);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reports, setReports] = useState<CrowdReport[]>(DEFAULT_REPORTS);
  const [lastUpdatedSeconds, setLastUpdatedSeconds] = useState(4);

  useEffect(() => {
    try {
      const savedBookings = localStorage.getItem('nextra_bookings');
      if (savedBookings) setBookings(JSON.parse(savedBookings));
      const savedReports = localStorage.getItem('nextra_reports');
      if (savedReports) setReports(JSON.parse(savedReports));
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const secTimer = setInterval(() => {
      setLastUpdatedSeconds((s) => (s >= 8 ? 1 : s + 1));
    }, 1000);

    const simTimer = setInterval(() => {
      setBuses((prev) =>
        prev.map((bus) => {
          const crowdDelta = Math.round((Math.random() - 0.5) * 6);
          const newCrowd = Math.min(95, Math.max(10, bus.crowd + crowdDelta));
          return { ...bus, crowd: newCrowd };
        })
      );
      setLastUpdatedSeconds(0);
    }, 8000);

    return () => {
      clearInterval(secTimer);
      clearInterval(simTimer);
    };
  }, []);

  const addBooking = (b: Booking) => {
    setBookings((prev) => {
      const updated = [b, ...prev];
      try {
        localStorage.setItem('nextra_bookings', JSON.stringify(updated));
      } catch {}
      return updated;
    });
    setBuses((prev) =>
      prev.map((bus) =>
        bus.id === b.busId
          ? { ...bus, occupancy: Math.min(bus.seats, bus.occupancy + 1) }
          : bus
      )
    );
  };

  const cancelBooking = (id: string) => {
    const target = bookings.find((b) => b.id === id);
    setBookings((prev) => {
      const updated = prev.map((b) =>
        b.id === id ? { ...b, status: 'CANCELLED' as const } : b
      );
      try {
        localStorage.setItem('nextra_bookings', JSON.stringify(updated));
      } catch {}
      return updated;
    });
    if (target && target.status === 'CONFIRMED') {
      setBuses((prev) =>
        prev.map((bus) =>
          bus.id === target.busId
            ? { ...bus, occupancy: Math.max(0, bus.occupancy - 1) }
            : bus
        )
      );
    }
  };

  const addReport = (r: Omit<CrowdReport, 'id' | 'timestamp'>) => {
    const newReport: CrowdReport = {
      ...r,
      id: `rep-${Date.now()}`,
      timestamp: 'Just now',
    };
    setReports((prev) => {
      const updated = [newReport, ...prev];
      try {
        localStorage.setItem('nextra_reports', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  return (
    <AppContext.Provider
      value={{ buses, bookings, reports, lastUpdatedSeconds, addBooking, cancelBooking, addReport }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

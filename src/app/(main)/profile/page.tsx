'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bell, HelpCircle, History, LogOut, MapPin, Plus, Settings, User } from 'lucide-react';
import { stops } from '@/lib/data/stops';
import { SimulatedBanner } from '@/components/ui/SimulatedBanner';
import { useApp } from '@/lib/context/AppContext';

export default function ProfilePage() {
  const { user, logoutUser, addSavedLocation, bookings, theme, toggleTheme, locale, toggleLocale } = useApp();
  const [newLabel, setNewLabel] = useState('');
  const [newStop, setNewStop] = useState(stops[0].name);

  if (!user.isLoggedIn) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center space-y-4">
        <User className="h-12 w-12 text-gray-400 mx-auto" />
        <h1 className="font-display text-2xl font-bold">You are signed out</h1>
        <Link href="/login" className="inline-block rounded-xl bg-orange px-6 py-3 text-sm font-bold text-navy">
          Sign In with OTP (123456)
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <SimulatedBanner text="Demo Rider Profile — Stored locally" />

      {/* Top Profile Banner (Matches PDF Screen 10) */}
      <div className="rounded-3xl bg-gradient-to-r from-navy to-navy-light text-cream p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-orange text-navy font-display font-black text-2xl flex items-center justify-center shadow">
            {user.name.split(' ').map((n) => n[0]).join('')}
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">{user.name}</h1>
            <p className="text-sm text-orange-light">{user.phone}</p>
            <span className="text-[11px] text-gray-300">Kota Daily Student Pass (Demo)</span>
          </div>
        </div>
        <button
          onClick={logoutUser}
          className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-bold self-start sm:self-auto"
        >
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Saved Locations */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 border border-gray-100 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg flex items-center gap-2">
            <MapPin className="h-5 w-5 text-orange" /> Saved Locations
          </h2>
          <div className="space-y-2">
            {user.savedLocations.map((loc, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl bg-cream dark:bg-slate-800 px-3.5 py-2.5 text-xs">
                <div>
                  <span className="font-bold">{loc.label}</span>
                  <span className="text-gray-500 ml-2">• {loc.stopName}</span>
                </div>
                <Link href={`/dashboard?to=${encodeURIComponent(loc.stopName.toLowerCase().replace(/\s+/g, '-'))}`} className="text-teal font-bold hover:underline">
                  Route →
                </Link>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newLabel.trim()) return;
              addSavedLocation(newLabel.trim(), newStop);
              setNewLabel('');
            }}
            className="pt-2 border-t dark:border-slate-800 flex gap-2"
          >
            <input
              type="text"
              placeholder="Label (e.g. Coaching)"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              className="flex-1 rounded-xl border bg-cream dark:bg-slate-800 px-3 py-2 text-xs"
            />
            <select
              value={newStop}
              onChange={(e) => setNewStop(e.target.value)}
              className="rounded-xl border bg-cream dark:bg-slate-800 px-2 py-2 text-xs"
            >
              {stops.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
            <button type="submit" aria-label="Add saved location" className="rounded-xl bg-orange text-navy px-3 py-2">
              <Plus className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Travel History & Preferences */}
        <div className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 border border-gray-100 dark:border-slate-800 shadow-sm space-y-3">
            <h2 className="font-display font-bold text-lg flex items-center gap-2">
              <History className="h-5 w-5 text-teal" /> Recent Travel History
            </h2>
            {bookings.slice(0, 3).map((b) => (
              <div key={b.id} className="flex justify-between items-center text-xs rounded-xl bg-cream dark:bg-slate-800 p-3">
                <div>
                  <div className="font-bold">{b.fromStop} → {b.toStop}</div>
                  <div className="text-gray-500">{b.dateTime} • Seat {b.seat}</div>
                </div>
                <span className="font-bold text-navy dark:text-orange">₹{b.fare}</span>
              </div>
            ))}
            <Link href="/bookings" className="inline-block text-xs font-bold text-teal hover:underline">
              View All Tickets →
            </Link>
          </div>

          <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 border border-gray-100 dark:border-slate-800 shadow-sm space-y-3 text-xs">
            <h2 className="font-display font-bold text-base flex items-center gap-2">
              <Settings className="h-4 w-4 text-orange" /> App Settings & Support
            </h2>
            <div className="flex justify-between items-center py-1">
              <span className="flex items-center gap-2"><Bell className="h-4 w-4 text-teal" /> Language</span>
              <button onClick={toggleLocale} className="rounded-lg bg-cream dark:bg-slate-800 px-3 py-1 font-bold">
                {locale === 'en' ? 'English (Switch to हिंदी)' : 'हिंदी (Switch to EN)'}
              </button>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="flex items-center gap-2"><Settings className="h-4 w-4 text-teal" /> Theme</span>
              <button onClick={toggleTheme} className="rounded-lg bg-cream dark:bg-slate-800 px-3 py-1 font-bold capitalize">
                {theme} Mode
              </button>
            </div>
            <div className="flex justify-between items-center py-1 text-gray-500">
              <span className="flex items-center gap-2"><HelpCircle className="h-4 w-4" /> Help & Support</span>
              <span>CSI Dept, University of Kota</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

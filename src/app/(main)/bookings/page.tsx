'use client';

import { useState } from 'react';
import Link from 'next/link';
import { QRCodeSVG } from 'qrcode.react';
import { Calendar, IndianRupee, Ticket, X } from 'lucide-react';
import { BookingRecord, useApp } from '@/lib/context/AppContext';
import { SimulatedBanner } from '@/components/ui/SimulatedBanner';

export default function MyBookingsPage() {
  const { bookings, cancelBooking } = useApp();
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const [activeTicket, setActiveTicket] = useState<BookingRecord | null>(null);

  const upcoming = bookings.filter((b) => b.status === 'Confirmed');
  const past = bookings.filter((b) => b.status !== 'Confirmed');
  const list = tab === 'upcoming' ? upcoming : past;

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <SimulatedBanner text="Stored locally in browser (localStorage)" className="mb-2" />
          <h1 className="font-display text-3xl sm:text-4xl font-black">My Bookings</h1>
        </div>
        <Link href="/booking" className="rounded-xl bg-orange px-4 py-2.5 text-xs font-bold text-navy shadow hover:bg-orange-light">
          + Book New Seat
        </Link>
      </div>

      {/* Upcoming / Past Tabs (Matches PDF Screen 9) */}
      <div className="grid grid-cols-2 rounded-2xl bg-white dark:bg-slate-900 p-1.5 border border-gray-200 dark:border-slate-700 max-w-sm">
        <button
          onClick={() => setTab('upcoming')}
          className={`rounded-xl py-2 text-xs font-bold ${
            tab === 'upcoming' ? 'bg-navy text-white dark:bg-orange dark:text-navy' : 'text-gray-500'
          }`}
        >
          Upcoming ({upcoming.length})
        </button>
        <button
          onClick={() => setTab('past')}
          className={`rounded-xl py-2 text-xs font-bold ${
            tab === 'past' ? 'bg-navy text-white dark:bg-orange dark:text-navy' : 'text-gray-500'
          }`}
        >
          Past / Cancelled ({past.length})
        </button>
      </div>

      {list.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 p-10 text-center border border-gray-100 dark:border-slate-800 space-y-3">
          <Ticket className="h-10 w-10 text-gray-300 mx-auto" />
          <p className="font-semibold text-sm text-gray-500">No {tab} tickets found.</p>
          <Link href="/booking" className="inline-block rounded-xl bg-orange px-4 py-2 text-xs font-bold text-navy">
            Reserve a Seat
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((b) => (
            <div
              key={b.id}
              className="rounded-2xl bg-white dark:bg-slate-900 p-5 border border-gray-100 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-lg">{b.fromStop} → {b.toStop}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      b.status === 'Confirmed'
                        ? 'bg-emerald-100 text-emerald-700'
                        : b.status === 'Completed'
                          ? 'bg-gray-100 text-gray-600'
                          : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
                <div className="text-xs text-gray-500 flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {b.dateTime}</span>
                  <span>Bus: <b>{b.busId}</b></span>
                  <span>Seat: <b>{b.seat}</b></span>
                  <span className="flex items-center font-bold text-navy dark:text-orange"><IndianRupee className="h-3.5 w-3.5" />{b.fare}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTicket(b)}
                  className="rounded-xl bg-navy dark:bg-orange text-white dark:text-navy px-4 py-2 text-xs font-bold"
                >
                  View Ticket
                </button>
                {b.status === 'Confirmed' && (
                  <button
                    onClick={() => cancelBooking(b.id)}
                    className="rounded-xl border border-red-200 text-red-600 px-3.5 py-2 text-xs font-bold hover:bg-red-50"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Ticket QR Modal */}
      {activeTicket && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 p-6 text-center space-y-4 shadow-2xl border">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-sm text-teal">QR Boarding Pass</span>
              <button onClick={() => setActiveTicket(null)} aria-label="Close ticket modal" className="text-gray-400 hover:text-gray-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            <h3 className="font-display text-lg font-bold">{activeTicket.fromStop} → {activeTicket.toStop}</h3>
            <p className="text-xs text-gray-500">{activeTicket.busName} • Seat {activeTicket.seat}</p>
            <div className="mx-auto w-fit rounded-2xl bg-white p-3 border">
              <QRCodeSVG value={`NEXTRA|${activeTicket.id}|${activeTicket.seat}|SIMULATED`} size={160} />
            </div>
            <p className="text-[11px] text-gray-400">ID: {activeTicket.id} • Simulated Prototype Ticket</p>
          </div>
        </div>
      )}
    </div>
  );
}

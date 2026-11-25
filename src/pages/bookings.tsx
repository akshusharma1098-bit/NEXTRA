import React, { useState } from 'react';
import Link from 'next/link';
import { useApp, Booking } from '@/context/AppContext';
import QRCodeTicket from '@/components/QRCodeTicket';
import { X } from 'lucide-react';

export default function BookingsPage() {
  const { bookings, cancelBooking } = useApp();
  const [tab, setTab] = useState<'CONFIRMED' | 'COMPLETED' | 'CANCELLED'>('CONFIRMED');
  const [ticketModal, setTicketModal] = useState<Booking | null>(null);

  const filtered = bookings.filter((b) => b.status === tab);

  return (
    <section className="max-w-3xl mx-auto py-4 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">My Bookings</h1>
        <div className="flex gap-2 bg-white p-1 rounded-xl border border-gray-200">
          {([
            { key: 'CONFIRMED', label: 'Upcoming' },
            { key: 'COMPLETED', label: 'Completed' },
            { key: 'CANCELLED', label: 'Cancelled' },
          ] as const).map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                tab === t.key ? 'bg-cyan text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-3xl p-8 text-center space-y-3">
          <p className="text-gray-500">No {tab.toLowerCase()} bookings found.</p>
          <Link href="/buses" className="inline-block px-5 py-2.5 rounded-xl bg-cyan text-white text-sm font-semibold">
            Book an EV Bus
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((b) => (
            <div key={b.id} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-gray-500">{b.id}</span>
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      b.status === 'CONFIRMED'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mt-1">
                  {b.busId} — Seat {b.seat}
                </h3>
                <p className="text-sm text-gray-600">
                  {b.route} • {b.passenger.date} • ₹{b.fare}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setTicketModal(b)}
                  className="px-4 py-2 rounded-xl bg-cyan text-white text-sm font-medium hover:bg-cyan/90"
                >
                  View Ticket
                </button>
                {b.status === 'CONFIRMED' && (
                  <button
                    onClick={() => cancelBooking(b.id)}
                    className="px-4 py-2 rounded-xl border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {ticketModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900">Ticket {ticketModal.id}</h3>
              <button onClick={() => setTicketModal(null)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            <QRCodeTicket booking={ticketModal} />
          </div>
        </div>
      )}
    </section>
  );
}

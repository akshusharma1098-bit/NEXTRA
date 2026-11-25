import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useApp, Booking } from '@/context/AppContext';
import { locations } from '@/data/mock';
import QRCodeTicket from '@/components/QRCodeTicket';
import { CheckCircle2 } from 'lucide-react';

const ALL_SEATS = Array.from({ length: 16 }, (_, i) => String(i + 1).padStart(2, '0'));

export default function BookingPage() {
  const router = useRouter();
  const { buses, bookings, addBooking } = useApp();
  const initialBusId = (router.query.busId as string) || 'EV-01';

  const [selectedBusId, setSelectedBusId] = useState(initialBusId);
  const bus = buses.find((b) => b.id === selectedBusId) || buses[0];

  const bookedSeats = useMemo(() => {
    const baseBooked = ['01', '04', '09', '14'];
    const userBooked = bookings
      .filter((b) => b.busId === bus.id && b.status === 'CONFIRMED')
      .map((b) => b.seat);
    return new Set([...baseBooked, ...userBooked]);
  }, [bookings, bus.id]);

  const [selectedSeat, setSelectedSeat] = useState<string>('');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [boarding, setBoarding] = useState('Talwandi');
  const [destination, setDestination] = useState('Kota Junction');
  const [date, setDate] = useState('2026-11-25');
  const [error, setError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSeat) {
      setError('Please select an available seat first.');
      return;
    }
    if (!name.trim() || !mobile.trim() || !email.trim()) {
      setError('Please fill in all passenger details.');
      return;
    }
    setError('');
    const newBooking: Booking = {
      id: `NX-${Math.floor(100000 + Math.random() * 900000)}`,
      busId: bus.id,
      route: bus.route,
      seat: selectedSeat,
      fare: bus.fare,
      passenger: { name, mobile, email, boarding, destination, date },
      status: 'CONFIRMED',
    };
    addBooking(newBooking);
    setConfirmedBooking(newBooking);
  };

  if (confirmedBooking) {
    return (
      <section className="max-w-lg mx-auto py-6">
        <div className="bg-white border border-emerald-200 rounded-3xl p-6 shadow-sm space-y-5">
          <div className="text-center">
            <CheckCircle2 size={44} className="text-emerald mx-auto mb-2" />
            <p className="text-xs font-bold uppercase tracking-wider text-emerald">NEXTRA DIGITAL TICKET</p>
            <h1 className="text-2xl font-bold text-gray-900 mt-1">Booking Confirmed</h1>
            <p className="text-sm font-mono text-gray-500 mt-1">Booking ID: {confirmedBooking.id}</p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-4 text-sm space-y-2 border border-gray-200">
            <div className="flex justify-between"><span className="text-gray-500">Bus</span><strong>{confirmedBooking.busId}</strong></div>
            <div className="flex justify-between"><span className="text-gray-500">Route</span><strong>{confirmedBooking.route}</strong></div>
            <div className="flex justify-between"><span className="text-gray-500">Seat</span><strong className="text-cyan">Seat {confirmedBooking.seat}</strong></div>
            <div className="flex justify-between"><span className="text-gray-500">Fare</span><strong>₹{confirmedBooking.fare}</strong></div>
            <div className="flex justify-between"><span className="text-gray-500">Passenger</span><strong>{confirmedBooking.passenger.name}</strong></div>
            <div className="flex justify-between"><span className="text-gray-500">Status</span><strong className="text-emerald">{confirmedBooking.status}</strong></div>
          </div>

          <QRCodeTicket booking={confirmedBooking} />

          <div className="flex gap-3">
            <Link
              href="/bookings"
              className="flex-1 text-center py-3 rounded-xl bg-cyan text-white font-semibold hover:bg-cyan/90"
            >
              Go to My Bookings
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto py-4 space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Seat Booking</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Step 1 & 2: Bus + Seat Grid */}
        <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">1. Select Bus</label>
            <select
              className="w-full border border-gray-200 rounded-xl p-2.5 bg-gray-50 font-medium"
              value={bus.id}
              onChange={(e) => {
                setSelectedBusId(e.target.value);
                setSelectedSeat('');
              }}
            >
              {buses.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} (₹{b.fare})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-500 mb-2">
              2. Select Seat ({selectedSeat ? `Selected: ${selectedSeat}` : 'None selected'})
            </label>
            <div className="flex gap-3 text-xs mb-3">
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-emerald inline-block" /> Available</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-cyan inline-block" /> Selected</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-200 inline-block" /> Booked</span>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              {ALL_SEATS.map((seat) => {
                const isBooked = bookedSeats.has(seat);
                const isSelected = selectedSeat === seat;
                return (
                  <button
                    key={seat}
                    type="button"
                    disabled={isBooked}
                    onClick={() => setSelectedSeat(seat)}
                    className={`py-3 rounded-xl font-bold text-sm transition ${
                      isBooked
                        ? 'bg-red-100 text-red-400 cursor-not-allowed border border-red-200'
                        : isSelected
                        ? 'bg-cyan text-white shadow-sm ring-2 ring-cyan/40'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    {seat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Step 3: Passenger Details */}
        <form onSubmit={handleConfirm} className="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm space-y-3">
          <h2 className="text-xs font-bold uppercase text-gray-500">3. Passenger Details</h2>
          {error && <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-xl">{error}</p>}
          <input
            type="text"
            required
            placeholder="Full Name"
            className="w-full border border-gray-200 rounded-xl p-2.5 bg-gray-50 text-sm"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="tel"
            required
            placeholder="Mobile Number"
            className="w-full border border-gray-200 rounded-xl p-2.5 bg-gray-50 text-sm"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
          <input
            type="email"
            required
            placeholder="Email Address"
            className="w-full border border-gray-200 rounded-xl p-2.5 bg-gray-50 text-sm"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              className="border border-gray-200 rounded-xl p-2.5 bg-gray-50 text-sm"
              value={boarding}
              onChange={(e) => setBoarding(e.target.value)}
            >
              {locations.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
            <select
              className="border border-gray-200 rounded-xl p-2.5 bg-gray-50 text-sm"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            >
              {locations.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
          <input
            type="date"
            required
            className="w-full border border-gray-200 rounded-xl p-2.5 bg-gray-50 text-sm"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-sm">
            <span>Total Fare ({selectedSeat ? `Seat ${selectedSeat}` : 'Select seat'})</span>
            <strong className="text-lg text-cyan">₹{bus.fare}</strong>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-cyan text-white font-semibold hover:bg-cyan/90 transition"
          >
            Confirm & Generate QR Ticket
          </button>
        </form>
      </div>
    </section>
  );
}

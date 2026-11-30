'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import {
  Armchair,
  CheckCircle2,
  CreditCard,
  Download,
  IndianRupee,
  ShieldCheck,
  Smartphone,
  Sparkles,
  User,
} from 'lucide-react';
import { buses, getBusById, SEAT_COLS, SEAT_ROWS } from '@/lib/data/buses';
import { stops } from '@/lib/data/stops';
import { CrowdBadge } from '@/components/ui/CrowdBadge';
import { SimulatedBanner } from '@/components/ui/SimulatedBanner';
import { BookingRecord, useApp } from '@/lib/context/AppContext';

function BookingContent() {
  const searchParams = useSearchParams();
  const { user, addBooking, showToast } = useApp();

  const initialBusId = searchParams.get('bus') || 'EV-01';
  const [busId, setBusId] = useState(initialBusId);
  const selectedBus = getBusById(busId) || buses[0];

  const [fromStop, setFromStop] = useState(searchParams.get('from') || 'Talwandi');
  const [toStop, setToStop] = useState(searchParams.get('to') || 'Kota Junction');

  // Seat grid state — ensure default seat like A12 or A3 is free
  const [selectedSeat, setSelectedSeat] = useState<string>('A3');
  const [step, setStep] = useState<'seat' | 'details' | 'payment' | 'confirmed'>('seat');
  const [passengerName, setPassengerName] = useState(user.name || 'Santosh Kumar');
  const [passengerPhone, setPassengerPhone] = useState(user.phone || '+91 98765 43210');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card'>('UPI');
  const [confirmedTicket, setConfirmedTicket] = useState<BookingRecord | null>(null);
  const qrWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reqSeat = searchParams.get('seat');
    if (reqSeat && !selectedBus.occupiedSeats.includes(reqSeat)) {
      setSelectedSeat(reqSeat);
    } else {
      // Pick first unoccupied seat
      for (const r of SEAT_ROWS) {
        for (const c of SEAT_COLS) {
          const code = `${r}${c}`;
          if (!selectedBus.occupiedSeats.includes(code)) {
            setSelectedSeat(code);
            return;
          }
        }
      }
    }
  }, [busId, selectedBus, searchParams]);

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const rec = addBooking({
      busId: selectedBus.id,
      busName: selectedBus.name,
      fromStop,
      toStop,
      dateTime: new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
      seat: selectedSeat,
      passengerName,
      passengerPhone,
      fare: selectedBus.demoFare,
      paymentMethod: `${paymentMethod} (Simulated)`,
    });
    setConfirmedTicket(rec);
    setStep('confirmed');
    showToast('Booking Confirmed!', `Seat ${selectedSeat} reserved on ${selectedBus.code}.`, 'success');
  };

  // Export clean downloadable PNG ticket combining ticket details + QR SVG
  const handleDownloadTicket = () => {
    if (!confirmedTicket || !qrWrapperRef.current) return;
    const svgEl = qrWrapperRef.current.querySelector('svg');
    if (!svgEl) return;

    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 420;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFF9EC';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0B1B2E';
    ctx.fillRect(0, 0, canvas.width, 84);

    ctx.fillStyle = '#F5A31A';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.fillText('NEXTRA — QR GATE PASS', 28, 50);

    ctx.fillStyle = '#0B1B2E';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(`${confirmedTicket.fromStop} → ${confirmedTicket.toStop}`, 28, 130);

    ctx.fillStyle = '#374151';
    ctx.font = '16px sans-serif';
    ctx.fillText(`Ticket ID: ${confirmedTicket.id}`, 28, 170);
    ctx.fillText(`Bus: ${confirmedTicket.busName}`, 28, 200);
    ctx.fillText(`Passenger: ${confirmedTicket.passengerName}`, 28, 230);
    ctx.fillText(`Seat: ${confirmedTicket.seat}   |   Fare: ₹${confirmedTicket.fare} (Simulated)`, 28, 260);
    ctx.fillText(`Date: ${confirmedTicket.dateTime}`, 28, 290);

    ctx.fillStyle = '#1F7A6B';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('Demo Data / Simulated Prototype • Department of CSI, University of Kota', 28, 385);

    const svgData = new XMLSerializer().serializeToString(svgEl);
    const img = new Image();
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(435, 115, 175, 175);
      ctx.drawImage(img, 445, 125, 155, 155);
      URL.revokeObjectURL(url);
      const link = document.createElement('a');
      link.download = `NEXTRA-Ticket-${confirmedTicket.id}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('Ticket Downloaded', `Saved NEXTRA-Ticket-${confirmedTicket.id}.png`, 'success');
    };
    img.src = url;
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <SimulatedBanner text="Simulated Seat Booking & Demo Payment — No real money charged" className="mb-2" />
          <h1 className="font-display text-3xl sm:text-4xl font-black">Smart Seat & QR Booking</h1>
        </div>
        <Link href="/bookings" className="text-xs font-bold text-teal hover:underline">
          View My Bookings →
        </Link>
      </div>

      {/* Progress Stepper */}
      <div className="grid grid-cols-4 gap-2 text-center text-xs font-bold">
        {[
          { id: 'seat', label: '1. Select Seat' },
          { id: 'details', label: '2. Passenger' },
          { id: 'payment', label: '3. Demo Pay' },
          { id: 'confirmed', label: '4. QR Pass' },
        ].map((s, idx) => {
          const stepsOrder = ['seat', 'details', 'payment', 'confirmed'];
          const active = stepsOrder.indexOf(step) >= idx;
          return (
            <div
              key={s.id}
              className={`rounded-xl py-2 px-2 border ${
                active
                  ? 'bg-navy text-white border-navy dark:bg-orange dark:text-navy dark:border-orange'
                  : 'bg-white dark:bg-slate-900 text-gray-400 border-gray-200 dark:border-slate-800'
              }`}
            >
              {s.label}
            </div>
          );
        })}
      </div>

      {step !== 'confirmed' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Main Step Content */}
          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 p-6 border border-gray-100 dark:border-slate-800 shadow-sm space-y-6">
            {step === 'seat' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold mb-1">Select Bus</label>
                    <select
                      value={busId}
                      onChange={(e) => setBusId(e.target.value)}
                      className="w-full rounded-xl border bg-cream dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
                    >
                      {buses.map((b) => (
                        <option key={b.id} value={b.id}>{b.code} (₹{b.demoFare})</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">From</label>
                    <select
                      value={fromStop}
                      onChange={(e) => setFromStop(e.target.value)}
                      className="w-full rounded-xl border bg-cream dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
                    >
                      {stops.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">To</label>
                    <select
                      value={toStop}
                      onChange={(e) => setToStop(e.target.value)}
                      className="w-full rounded-xl border bg-cream dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
                    >
                      {stops.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
                    </select>
                  </div>
                </div>

                {/* Seat Legend */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs border-y dark:border-slate-800 py-3">
                  <span className="flex items-center gap-1.5"><span className="h-4 w-4 rounded bg-cream border border-teal inline-block" /> Available</span>
                  <span className="flex items-center gap-1.5"><span className="h-4 w-4 rounded bg-orange inline-block" /> Selected ({selectedSeat})</span>
                  <span className="flex items-center gap-1.5"><span className="h-4 w-4 rounded bg-gray-300 dark:bg-slate-700 inline-block" /> Taken</span>
                </div>

                {/* Interactive Seat Map Grid */}
                <div className="mx-auto max-w-xs rounded-2xl bg-cream/60 dark:bg-slate-950 p-4 border border-gray-200 dark:border-slate-800 space-y-2.5">
                  <div className="text-right text-[11px] font-bold text-gray-400 pb-2 border-b dark:border-slate-800">
                    🚌 Driver Cabin
                  </div>
                  {SEAT_ROWS.map((row) => (
                    <div key={row} className="grid grid-cols-5 gap-2 items-center">
                      {[1, 2].map((col) => {
                        const code = `${row}${col}`;
                        const taken = selectedBus.occupiedSeats.includes(code);
                        const active = selectedSeat === code;
                        return (
                          <button
                            key={code}
                            type="button"
                            disabled={taken}
                            onClick={() => setSelectedSeat(code)}
                            aria-label={`Seat ${code} ${taken ? 'taken' : 'available'}`}
                            className={`h-9 rounded-lg text-xs font-bold transition-all ${
                              taken
                                ? 'bg-gray-200 dark:bg-slate-800 text-gray-400 cursor-not-allowed'
                                : active
                                  ? 'bg-orange text-navy ring-2 ring-navy scale-105 shadow'
                                  : 'bg-white dark:bg-slate-900 border border-teal/50 hover:bg-teal/10'
                            }`}
                          >
                            {code}
                          </button>
                        );
                      })}
                      <div className="text-center text-[10px] text-gray-400">Aisle</div>
                      {[3, 4].map((col) => {
                        const code = `${row}${col}`;
                        const taken = selectedBus.occupiedSeats.includes(code);
                        const active = selectedSeat === code;
                        return (
                          <button
                            key={code}
                            type="button"
                            disabled={taken}
                            onClick={() => setSelectedSeat(code)}
                            aria-label={`Seat ${code} ${taken ? 'taken' : 'available'}`}
                            className={`h-9 rounded-lg text-xs font-bold transition-all ${
                              taken
                                ? 'bg-gray-200 dark:bg-slate-800 text-gray-400 cursor-not-allowed'
                                : active
                                  ? 'bg-orange text-navy ring-2 ring-navy scale-105 shadow'
                                  : 'bg-white dark:bg-slate-900 border border-teal/50 hover:bg-teal/10'
                            }`}
                          >
                            {code}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setStep('details')}
                  className="w-full rounded-2xl bg-navy dark:bg-orange text-white dark:text-navy py-3.5 text-sm font-bold hover:opacity-95"
                >
                  Continue with Seat {selectedSeat} →
                </button>
              </>
            )}

            {step === 'details' && (
              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold flex items-center gap-2">
                  <User className="h-5 w-5 text-teal" /> Passenger Details
                </h2>
                <div className="space-y-3 text-sm">
                  <div>
                    <label className="block text-xs font-bold mb-1">Full Name</label>
                    <input
                      type="text"
                      value={passengerName}
                      onChange={(e) => setPassengerName(e.target.value)}
                      className="w-full rounded-xl border bg-cream dark:bg-slate-800 px-3.5 py-2.5"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Mobile Number</label>
                    <input
                      type="text"
                      value={passengerPhone}
                      onChange={(e) => setPassengerPhone(e.target.value)}
                      className="w-full rounded-xl border bg-cream dark:bg-slate-800 px-3.5 py-2.5"
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setStep('seat')}
                    className="rounded-xl border px-5 py-3 text-xs font-bold"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => setStep('payment')}
                    className="flex-1 rounded-xl bg-orange text-navy py-3 text-sm font-bold hover:bg-orange-light"
                  >
                    Proceed to Demo Payment →
                  </button>
                </div>
              </div>
            )}

            {step === 'payment' && (
              <form onSubmit={handleConfirmPayment} className="space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-bold">Simulated Checkout</h2>
                  <span className="text-[11px] font-bold text-teal bg-teal/10 px-2.5 py-1 rounded-full">
                    No Real Payment
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('UPI')}
                    className={`rounded-2xl p-4 border-2 text-left space-y-1 ${
                      paymentMethod === 'UPI' ? 'border-orange bg-orange/10' : 'border-gray-200 dark:border-slate-700'
                    }`}
                  >
                    <Smartphone className="h-5 w-5 text-teal" />
                    <div className="font-bold text-sm">UPI App (Demo)</div>
                    <div className="text-[11px] text-gray-500">GPay / PhonePe / Paytm</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Card')}
                    className={`rounded-2xl p-4 border-2 text-left space-y-1 ${
                      paymentMethod === 'Card' ? 'border-orange bg-orange/10' : 'border-gray-200 dark:border-slate-700'
                    }`}
                  >
                    <CreditCard className="h-5 w-5 text-navy-light dark:text-orange" />
                    <div className="font-bold text-sm">Debit / RuPay (Demo)</div>
                    <div className="text-[11px] text-gray-500">Instant simulated pass</div>
                  </button>
                </div>

                <div className="rounded-xl bg-cream dark:bg-slate-800 p-3.5 text-xs text-gray-600 dark:text-gray-300 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-teal shrink-0" />
                  <span>Prototype mode: Clicking Pay generates a local QR boarding ticket without processing any real transaction.</span>
                </div>

                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep('details')} className="rounded-xl border px-5 py-3 text-xs font-bold">
                    ← Back
                  </button>
                  <button type="submit" className="flex-1 rounded-xl bg-teal text-white py-3.5 text-sm font-bold hover:bg-teal-light shadow-lg">
                    Pay ₹{selectedBus.demoFare} (Simulated) & Get QR Pass
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Trip Summary */}
          <div className="lg:col-span-5 rounded-2xl bg-navy text-cream p-6 h-fit space-y-4 shadow-md">
            <h3 className="font-display text-lg font-bold text-orange">Trip Summary</h3>
            <div className="space-y-2.5 text-sm border-b border-white/15 pb-4">
              <div className="flex justify-between">
                <span className="text-gray-300">Bus</span>
                <span className="font-bold">{selectedBus.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Route</span>
                <span className="font-bold">{fromStop} → {toStop}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Selected Seat</span>
                <span className="font-bold text-orange inline-flex items-center gap-1">
                  <Armchair className="h-4 w-4" /> {selectedSeat}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Crowd Forecast</span>
                <CrowdBadge percent={selectedBus.crowdPercent} />
              </div>
            </div>
            <div className="flex items-center justify-between text-xl font-display font-black">
              <span>Total Demo Fare</span>
              <span className="text-orange flex items-center"><IndianRupee className="h-5 w-5" /> {selectedBus.demoFare}</span>
            </div>
          </div>
        </div>
      ) : (
        /* Step 4: Booking Confirmed + Confetti + QR Pass + Download PNG */
        confirmedTicket && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative mx-auto max-w-lg rounded-3xl bg-white dark:bg-slate-900 p-8 border-2 border-teal shadow-2xl text-center space-y-5 overflow-hidden"
          >
            {/* Simulated Confetti Dots */}
            <div className="pointer-events-none flex justify-center gap-2 text-orange">
              <Sparkles className="h-5 w-5 animate-bounce" />
              <Sparkles className="h-5 w-5 text-teal animate-pulse" />
              <Sparkles className="h-5 w-5 animate-bounce" />
            </div>

            <div className="mx-auto h-14 w-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="h-9 w-9" />
            </div>

            <div>
              <h2 className="font-display text-2xl font-black">Booking Confirmed!</h2>
              <p className="text-xs text-gray-500 mt-1">Your simulated QR gate pass is ready below.</p>
            </div>

            <div className="rounded-2xl bg-cream dark:bg-slate-800 p-4 text-left text-xs space-y-2 border border-gray-200 dark:border-slate-700">
              <div className="flex justify-between"><span className="text-gray-500">Ticket ID</span><span className="font-bold">{confirmedTicket.id}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Route</span><span className="font-bold">{confirmedTicket.fromStop} → {confirmedTicket.toStop}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Bus</span><span className="font-bold">{confirmedTicket.busId}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Date & Time</span><span className="font-bold">{confirmedTicket.dateTime}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Seat</span><span className="font-bold text-teal">{confirmedTicket.seat}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Total Fare</span><span className="font-bold">₹{confirmedTicket.fare} (Simulated)</span></div>
            </div>

            <div ref={qrWrapperRef} className="mx-auto w-fit rounded-2xl bg-white p-4 border shadow-sm">
              <QRCodeSVG
                value={JSON.stringify({
                  id: confirmedTicket.id,
                  bus: confirmedTicket.busId,
                  route: `${confirmedTicket.fromStop}->${confirmedTicket.toStop}`,
                  seat: confirmedTicket.seat,
                  simulated: true,
                })}
                size={156}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleDownloadTicket}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-navy text-white py-3 text-sm font-bold hover:opacity-90"
              >
                <Download className="h-4 w-4" /> Download Ticket (PNG)
              </button>
              <Link
                href="/bookings"
                className="flex-1 inline-flex items-center justify-center rounded-2xl bg-orange text-navy py-3 text-sm font-bold hover:bg-orange-light"
              >
                Go to My Bookings
              </Link>
            </div>
          </motion.div>
        )
      )}
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading Booking Flow...</div>}>
      <BookingContent />
    </Suspense>
  );
}

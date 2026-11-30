'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { KeyRound, Smartphone } from 'lucide-react';
import { SimulatedBanner } from '@/components/ui/SimulatedBanner';
import { NextraLogo } from '@/components/ui/NextraLogo';
import { useApp } from '@/lib/context/AppContext';

export default function LoginPage() {
  const router = useRouter();
  const { loginUser, showToast } = useApp();

  const [phone, setPhone] = useState('98765 43210');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('123456');

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpSent(true);
    showToast('Demo OTP Sent', 'Use simulated OTP 123456 to sign in.', 'success');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.trim() === '123456') {
      loginUser(`+91 ${phone}`, 'Santosh Kumar');
      router.push('/profile');
    } else {
      showToast('Invalid Demo OTP', 'Please enter demo OTP: 123456', 'warning');
    }
  };

  const handleGoogleDemo = () => {
    loginUser('+91 98765 43210', 'Santosh Kumar');
    router.push('/profile');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-3xl bg-white dark:bg-slate-900 p-8 border border-gray-200 dark:border-slate-800 shadow-xl space-y-6">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <NextraLogo variant="full" />
          </div>
          <SimulatedBanner />
          <h1 className="font-display text-2xl font-black pt-1">Login / Sign Up</h1>
          <p className="text-xs text-gray-500">Enter your mobile number to continue with NEXTRA</p>
        </div>

        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-bold mb-1.5">Mobile Number</label>
              <div className="flex items-center rounded-xl border border-gray-200 dark:border-slate-700 bg-cream dark:bg-slate-800 px-3 py-2.5 gap-2">
                <span className="text-sm font-bold text-gray-600 dark:text-gray-300">🇮🇳 +91</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold focus:outline-none"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-navy text-white py-3 text-sm font-bold hover:opacity-95 shadow"
            >
              <Smartphone className="h-4 w-4 text-orange" /> Get OTP →
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-bold mb-1.5">Enter 6-Digit Demo OTP (123456)</label>
              <div className="flex items-center rounded-xl border border-orange bg-cream dark:bg-slate-800 px-3 py-2.5 gap-2">
                <KeyRound className="h-4 w-4 text-orange" />
                <input
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full bg-transparent text-sm font-bold tracking-widest focus:outline-none"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-orange text-navy py-3 text-sm font-bold hover:bg-orange-light shadow"
            >
              Verify & Sign In →
            </button>
          </form>
        )}

        <div className="relative text-center text-xs text-gray-400">
          <span className="bg-white dark:bg-slate-900 px-2 relative z-10">or</span>
          <div className="absolute inset-x-0 top-1/2 border-t dark:border-slate-800" />
        </div>

        <button
          onClick={handleGoogleDemo}
          className="w-full rounded-xl border border-gray-200 dark:border-slate-700 py-2.5 text-xs font-bold hover:bg-cream dark:hover:bg-slate-800"
        >
          Continue with Google (Simulated Demo)
        </button>
      </div>
    </div>
  );
}

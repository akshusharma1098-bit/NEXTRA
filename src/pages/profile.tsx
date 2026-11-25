import { useApp } from '@/context/AppContext';
import Link from 'next/link';

export default function ProfilePage() {
  const { bookings } = useApp();
  return (
    <section className="max-w-xl mx-auto py-6">
      <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">Commuter Profile</h1>
        <p className="text-sm text-gray-500">Kota Smart Mobility Demo Account</p>
        <div className="bg-gray-50 rounded-2xl p-4 space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-gray-500">City</span><strong>Kota, Rajasthan</strong></div>
          <div className="flex justify-between"><span className="text-gray-500">Active Bookings</span><strong>{bookings.filter((b) => b.status === 'CONFIRMED').length}</strong></div>
        </div>
        <Link href="/bookings" className="block text-center py-2.5 rounded-xl bg-cyan text-white font-semibold">
          View My Bookings
        </Link>
      </div>
    </section>
  );
}

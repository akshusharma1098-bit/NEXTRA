import { useRouter } from 'next/router';
import { getScoredRoutes } from '@/services/routing';
import RouteCard from '@/components/RouteCard';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function RoutesPage() {
  const router = useRouter();
  const from = (router.query.from as string) || 'Talwandi';
  const to = (router.query.to as string) || 'Kota Junction';

  const routes = getScoredRoutes();
  const best = routes[0];
  const nextBestDuration = routes[1]?.duration ?? best.duration;
  const savedMins = Math.max(0, nextBestDuration - best.duration + 4);

  return (
    <section className="max-w-3xl mx-auto py-4">
      <div className="flex items-center justify-between mb-6">
        <div>
          <Link href="/dashboard" className="inline-flex items-center gap-1 text-sm text-cyan hover:underline mb-1">
            <ArrowLeft size={14} /> Change Route
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            {from} → {to}
          </h1>
          <p className="text-sm text-gray-500">Ranked dynamically by NEXTRA AI Route Scoring Engine (Demo Data)</p>
        </div>
      </div>

      <RouteCard route={best} recommended savedMins={savedMins} />

      <h2 className="text-lg font-bold text-gray-800 mt-8 mb-3">Alternative Routes</h2>
      {routes.slice(1).map((r) => (
        <RouteCard key={r.id} route={r} />
      ))}
    </section>
  );
}

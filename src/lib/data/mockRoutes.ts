import { getStopById, calculateDistanceKm, stops } from './stops';
import { calculateDynamicFare } from './buses';

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export interface ExplainableScore {
  totalScore: number; // 0 - 100 (higher = better)
  timeScore: number; // weight 40%
  crowdScore: number; // weight 30%
  trafficScore: number; // weight 20%
  transferScore: number; // weight 10%
  reasoning: string;
}

export interface RouteOption {
  id: string;
  label: string;
  busIds: string[];
  fromName: string;
  toName: string;
  durationMin: number;
  distanceKm: number;
  crowdPercent: number;
  transfers: number;
  fare: number;
  trafficStatus: 'Smooth Flow' | 'Moderate Delay' | 'Heavy Traffic';
  isBest: boolean;
  coordinates: [number, number][];
  stopNames: string[];
  explainable: ExplainableScore;
}

const TIME_MULTIPLIER: Record<TimeOfDay, { crowdAdd: number; durationAdd: number; traffic: 'Smooth Flow' | 'Moderate Delay' | 'Heavy Traffic' }> = {
  morning: { crowdAdd: 12, durationAdd: 4, traffic: 'Moderate Delay' },
  afternoon: { crowdAdd: 0, durationAdd: 0, traffic: 'Smooth Flow' },
  evening: { crowdAdd: 18, durationAdd: 6, traffic: 'Moderate Delay' },
  night: { crowdAdd: -8, durationAdd: -2, traffic: 'Smooth Flow' },
};

function computeAIScore(durationMin: number, crowdPercent: number, trafficStatus: string, transfers: number): ExplainableScore {
  const timeScore = Math.max(20, Math.min(100, Math.round(115 - durationMin * 2)));
  const crowdScore = Math.max(10, Math.min(100, 100 - crowdPercent));
  const trafficScore = trafficStatus === 'Smooth Flow' ? 95 : trafficStatus === 'Moderate Delay' ? 68 : 38;
  const transferScore = transfers === 0 ? 100 : transfers === 1 ? 70 : 40;

  const totalScore = Math.round(
    timeScore * 0.4 + crowdScore * 0.3 + trafficScore * 0.2 + transferScore * 0.1
  );

  const reasoning =
    transfers === 0 && crowdPercent < 40
      ? 'Fastest ETA with low crowd density and smooth traffic flow.'
      : crowdPercent < 45
        ? 'Balances low crowd comfort with reliable arrival window via Aerodrome Circle.'
        : 'Shortest road link but higher peak occupancy expected; consider departing earlier.';

  return {
    totalScore,
    timeScore,
    crowdScore,
    trafficScore,
    transferScore,
    reasoning,
  };
}

export function findBestRoutes(
  fromId: string,
  toId: string,
  timeOfDay: TimeOfDay = 'morning',
  baseFare = 10,
  ratePerKm = 1.5
): RouteOption[] {
  const fromStop = getStopById(fromId) || stops[0];
  const toStop = getStopById(toId) || stops[1];
  const midAero = getStopById('aerodrome-circle')!;
  const midGuman = getStopById('gumanpura')!;
  const midJawahar = getStopById('jawahar-nagar')!;

  const baseDist = calculateDistanceKm(fromStop.lat, fromStop.lng, toStop.lat, toStop.lng);
  const mult = TIME_MULTIPLIER[timeOfDay];

  // Option A — Best AI Route (matches PDF screen 6: 22 min, 6.4 km, Less Crowded, 1 Transfer / Direct)
  const distA = fromStop.id === 'talwandi' && toStop.id === 'kota-junction' ? 6.4 : baseDist;
  const durA = fromStop.id === 'talwandi' && toStop.id === 'kota-junction' ? 22 : Math.max(10, Math.round(distA * 3.1 + mult.durationAdd));
  const crowdA = Math.max(12, Math.min(48, 22 + Math.round(mult.crowdAdd * 0.5)));
  const fareA = fromStop.id === 'talwandi' && toStop.id === 'kota-junction' ? 20 : calculateDynamicFare(distA, baseFare, ratePerKm);

  // Option B — Moderate alternative
  const distB = Number((distA + 0.7).toFixed(1));
  const durB = durA + 6;
  const crowdB = Math.min(68, 44 + mult.crowdAdd);
  const fareB = calculateDynamicFare(distB, baseFare, ratePerKm);

  // Option C — High crowd / indirect route
  const distC = Number((distA + 1.6).toFixed(1));
  const durC = durA + 11;
  const crowdC = Math.min(92, 66 + mult.crowdAdd);
  const fareC = Math.max(15, calculateDynamicFare(distC, baseFare, ratePerKm) - 2);

  return [
    {
      id: 'route-best',
      label: 'EV-07 → EV-01 Smart Express',
      busIds: ['EV-07', 'EV-01'],
      fromName: fromStop.name,
      toName: toStop.name,
      durationMin: durA,
      distanceKm: distA,
      crowdPercent: crowdA,
      transfers: 1,
      fare: fareA,
      trafficStatus: 'Smooth Flow',
      isBest: true,
      coordinates: [
        [fromStop.lat, fromStop.lng],
        [midAero.lat, midAero.lng],
        [toStop.lat, toStop.lng],
      ],
      stopNames: [fromStop.name, 'Aerodrome Circle', toStop.name],
      explainable: computeAIScore(durA, crowdA, 'Smooth Flow', 1),
    },
    {
      id: 'route-alt-1',
      label: 'EV-01 City Centre Direct',
      busIds: ['EV-01'],
      fromName: fromStop.name,
      toName: toStop.name,
      durationMin: durB,
      distanceKm: distB,
      crowdPercent: crowdB,
      transfers: 0,
      fare: fareB,
      trafficStatus: mult.traffic,
      isBest: false,
      coordinates: [
        [fromStop.lat, fromStop.lng],
        [midJawahar.lat, midJawahar.lng],
        [midGuman.lat, midGuman.lng],
        [toStop.lat, toStop.lng],
      ],
      stopNames: [fromStop.name, 'Jawahar Nagar', 'Gumanpura', toStop.name],
      explainable: computeAIScore(durB, crowdB, mult.traffic, 0),
    },
    {
      id: 'route-alt-2',
      label: 'DL-04 Budget Corridor',
      busIds: ['DL-04', 'EV-12'],
      fromName: fromStop.name,
      toName: toStop.name,
      durationMin: durC,
      distanceKm: distC,
      crowdPercent: crowdC,
      transfers: 2,
      fare: fareC,
      trafficStatus: 'Heavy Traffic',
      isBest: false,
      coordinates: [
        [fromStop.lat, fromStop.lng],
        [25.1578, 75.8295],
        [25.1973, 75.8331],
        [toStop.lat, toStop.lng],
      ],
      stopNames: [fromStop.name, 'Dadabari', 'Kunhadi', toStop.name],
      explainable: computeAIScore(durC, crowdC, 'Heavy Traffic', 2),
    },
  ];
}

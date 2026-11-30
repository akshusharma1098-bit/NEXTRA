/**
 * NEXTRA Prediction API Adapter (/lib/api/predict.ts)
 * ---------------------------------------------------
 * Currently runs a deterministic local heuristic simulation so the frontend
 * prototype works 100% offline/client-side without a backend.
 *
 * To connect a FastAPI + scikit-learn model later:
 * 1. Set NEXT_PUBLIC_PREDICT_API_URL in .env.local (e.g. http://localhost:8000)
 * 2. Replace the local fallback inside `predictCrowd()` with:
 *    const res = await fetch(`${process.env.NEXT_PUBLIC_PREDICT_API_URL}/predict`, {
 *      method: 'POST',
 *      headers: { 'Content-Type': 'application/json' },
 *      body: JSON.stringify(input),
 *    });
 *    return await res.json();
 */

export type TimePeriod = 'morning' | 'afternoon' | 'evening' | 'night';

export interface CrowdPredictionInput {
  stopId: string;
  stopName: string;
  period: TimePeriod;
  trafficSignal?: 'clear' | 'moderate' | 'heavy';
}

export interface ForecastPoint {
  horizon: 'Now' | '+15 min' | '+30 min';
  horizonHi: string;
  crowdPercent: number;
  level: 'low' | 'moderate' | 'high';
}

export interface CrowdPredictionResult {
  stopId: string;
  stopName: string;
  period: TimePeriod;
  points: ForecastPoint[];
  recommendation: string;
  recommendationHi: string;
  signalsUsed: {
    timeFactor: string;
    trafficFactor: string;
    historicalPattern: string;
    confidence: number;
  };
  simulated: true;
}

const STOP_BASELINES: Record<string, number> = {
  talwandi: 22, // Matches pitch deck exact numbers: Now 22%, +15 min 31%, +30 min 47%
  'kota-junction': 34,
  'aerodrome-circle': 28,
  'city-mall': 42,
  kunhadi: 18,
  'landmark-city': 26,
  gumanpura: 38,
  'jawahar-nagar': 31,
  'jhalawar-road': 24,
  dadabari: 46,
  'rajiv-gandhi-nagar': 29,
};

const PERIOD_DELTAS: Record<TimePeriod, { offset: number; traffic: string; pattern: string }> = {
  morning: { offset: 0, traffic: 'Moderate coaching rush', pattern: 'Peak 8–10 AM student flow' },
  afternoon: { offset: -6, traffic: 'Smooth mid-day flow', pattern: 'Off-peak steady ridership' },
  evening: { offset: 14, traffic: 'Heavy market & hostel rush', pattern: 'High 5–8 PM return wave' },
  night: { offset: -12, traffic: 'Clear arterial corridors', pattern: 'Low late-evening demand' },
};

function classifyLevel(pct: number): 'low' | 'moderate' | 'high' {
  if (pct < 40) return 'low';
  if (pct < 70) return 'moderate';
  return 'high';
}

export async function predictCrowd(input: CrowdPredictionInput): Promise<CrowdPredictionResult> {
  // Future FastAPI endpoint hook:
  // if (process.env.NEXT_PUBLIC_PREDICT_API_URL) { ... }

  const base = STOP_BASELINES[input.stopId] ?? 25;
  const periodInfo = PERIOD_DELTAS[input.period];
  const trafficBump =
    input.trafficSignal === 'heavy' ? 12 : input.trafficSignal === 'moderate' ? 5 : 0;

  // Exact Talwandi Morning default matches pitch deck Slide 7: Now 22%, +15 min 31%, +30 min 47%
  const isTalwandiDefault = input.stopId === 'talwandi' && input.period === 'morning' && !input.trafficSignal;

  const nowPct = isTalwandiDefault
    ? 22
    : Math.max(8, Math.min(92, base + periodInfo.offset + trafficBump));
  const plus15Pct = isTalwandiDefault
    ? 31
    : Math.max(10, Math.min(95, nowPct + 9));
  const plus30Pct = isTalwandiDefault
    ? 47
    : Math.max(12, Math.min(98, nowPct + 25));

  const risingFast = plus30Pct - nowPct >= 20 || plus30Pct >= 45;

  return {
    stopId: input.stopId,
    stopName: input.stopName,
    period: input.period,
    points: [
      { horizon: 'Now', horizonHi: 'अभी', crowdPercent: nowPct, level: classifyLevel(nowPct) },
      { horizon: '+15 min', horizonHi: '+15 मिनट', crowdPercent: plus15Pct, level: classifyLevel(plus15Pct) },
      { horizon: '+30 min', horizonHi: '+30 मिनट', crowdPercent: plus30Pct, level: classifyLevel(plus30Pct) },
    ],
    recommendation: risingFast
      ? `Leave 15 minutes earlier to avoid crowd (+${plus30Pct - nowPct}% surge expected in 30 min at ${input.stopName}).`
      : `Comfortable boarding window at ${input.stopName} for the next 30 minutes.`,
    recommendationHi: risingFast
      ? `भीड़ से बचने के लिए 15 मिनट पहले निकलें (${input.stopName} पर 30 मिनट में +${plus30Pct - nowPct}% वृद्धि अनुमानित)।`
      : `${input.stopName} पर अगले 30 मिनट तक आरामदायक यात्रा संभव है।`,
    signalsUsed: {
      timeFactor: `${input.period.charAt(0).toUpperCase() + input.period.slice(1)} schedule window`,
      trafficFactor: periodInfo.traffic,
      historicalPattern: periodInfo.pattern,
      confidence: 89,
    },
    simulated: true,
  };
}

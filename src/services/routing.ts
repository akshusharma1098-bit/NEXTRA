import { routes } from '@/data/mock';

export function calculateScore(route: typeof routes[0]): number {
  const { duration, crowd, traffic, waiting, transfers } = route;
  const travelPenalty = duration;
  const crowdPenalty = (crowd / 10) * 5;
  const trafficPenalty = traffic;
  const waitingPenalty = waiting * 2;
  const transferPenalty = transfers * 3;
  const raw = 100 - (travelPenalty + crowdPenalty + trafficPenalty + waitingPenalty + transferPenalty);
  return Math.max(0, Math.min(100, Math.round(raw)));
}

export function getScoredRoutes() {
  return routes.map((r) => ({ ...r, score: calculateScore(r) })).sort((a, b) => b.score - a.score);
}

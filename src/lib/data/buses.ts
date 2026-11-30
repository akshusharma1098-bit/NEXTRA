export interface Bus {
  id: string;
  code: string;
  plateNumber: string;
  name: string;
  nameHi: string;
  type: 'Electric AC' | 'City Express';
  stopIds: string[];
  routeSummary: string;
  demoFare: number;
  freeSeats: number;
  totalSeats: number;
  crowdPercent: number;
  etaMinutes: number;
  distanceKm: number;
  speedKmh: number;
  trafficStatus: 'Smooth' | 'Moderate' | 'Heavy';
  occupiedSeats: string[];
}

export const buses: Bus[] = [
  {
    id: 'EV-01',
    code: 'EV-01',
    plateNumber: 'RJ-20-EV-0101',
    name: 'EV-01 — City Centre Line',
    nameHi: 'EV-01 — सिटी सेंटर लाइन',
    type: 'Electric AC',
    stopIds: ['jhalawar-road', 'aerodrome-circle', 'gumanpura', 'kota-junction'],
    routeSummary: 'Jhalawar Road → Aerodrome Circle → Gumanpura → Kota Junction',
    demoFare: 20,
    freeSeats: 12,
    totalSeats: 32,
    crowdPercent: 22,
    etaMinutes: 3,
    distanceKm: 6.4,
    speedKmh: 28,
    trafficStatus: 'Smooth',
    occupiedSeats: [
      'A1', 'A2', 'A4', 'B1', 'B3', 'B4', 'C1', 'C2', 'C3', 'D1',
      'D2', 'E1', 'E3', 'E4', 'F1', 'F2', 'G1', 'G3', 'H2', 'H4',
    ],
  },
  {
    id: 'EV-07',
    code: 'EV-07',
    plateNumber: 'RJ-20-EV-0707',
    name: 'EV-07 — Coaching Corridor',
    nameHi: 'EV-07 — कोचिंग कॉरिडोर',
    type: 'Electric AC',
    stopIds: ['aerodrome-circle', 'jawahar-nagar', 'talwandi', 'rajiv-gandhi-nagar'],
    routeSummary: 'Aerodrome Circle → Jawahar Nagar → Talwandi → Rajiv Gandhi Nagar',
    demoFare: 25,
    freeSeats: 8,
    totalSeats: 32,
    crowdPercent: 30,
    etaMinutes: 5,
    distanceKm: 4.8,
    speedKmh: 24,
    trafficStatus: 'Smooth',
    occupiedSeats: [
      'A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'C1', 'C2', 'C4',
      'D1', 'D2', 'D3', 'E1', 'E2', 'E3', 'F1', 'F2', 'F4', 'G1',
      'G2', 'G4', 'H1', 'H3',
    ],
  },
  {
    id: 'EV-12',
    code: 'EV-12',
    plateNumber: 'RJ-20-EV-1212',
    name: 'EV-12 — Chambal Station Link',
    nameHi: 'EV-12 — चंबल स्टेशन लिंक',
    type: 'Electric AC',
    stopIds: ['kunhadi', 'landmark-city', 'kota-junction'],
    routeSummary: 'Kunhadi → Landmark City → Kota Junction',
    demoFare: 20,
    freeSeats: 14,
    totalSeats: 32,
    crowdPercent: 15,
    etaMinutes: 4,
    distanceKm: 7.1,
    speedKmh: 30,
    trafficStatus: 'Smooth',
    occupiedSeats: [
      'A1', 'A3', 'B2', 'B4', 'C1', 'C3', 'D2', 'D4', 'E1', 'E2',
      'F1', 'F3', 'G2', 'G4', 'H1', 'H2', 'H3', 'H4',
    ],
  },
  {
    id: 'DL-04',
    code: 'DL-04',
    plateNumber: 'RJ-20-DL-0404',
    name: 'DL-04 — South Mall Express',
    nameHi: 'DL-04 — साउथ मॉल एक्सप्रेस',
    type: 'City Express',
    stopIds: ['dadabari', 'talwandi', 'rajiv-gandhi-nagar', 'city-mall'],
    routeSummary: 'Dadabari → Talwandi → Rajiv Gandhi Nagar → City Mall',
    demoFare: 15,
    freeSeats: 6,
    totalSeats: 32,
    crowdPercent: 62,
    etaMinutes: 7,
    distanceKm: 5.5,
    speedKmh: 19,
    trafficStatus: 'Moderate',
    occupiedSeats: [
      'A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'B4', 'C1', 'C2',
      'C3', 'C4', 'D1', 'D2', 'D3', 'D4', 'E1', 'E2', 'E3', 'E4',
      'F1', 'F2', 'F3', 'G1', 'G2', 'H1',
    ],
  },
];

export interface TrafficSegment {
  id: string;
  name: string;
  from: [number, number];
  to: [number, number];
  status: 'clear' | 'slow' | 'heavy';
}

export const trafficSegments: TrafficSegment[] = [
  {
    id: 'seg-1',
    name: 'Kunhadi → Landmark City → Kota Junction',
    from: [25.1973, 75.8331],
    to: [25.2226, 75.8812],
    status: 'clear',
  },
  {
    id: 'seg-2',
    name: 'Jhalawar Road → Aerodrome Circle → Gumanpura',
    from: [25.1495, 75.8532],
    to: [25.1742, 75.8456],
    status: 'clear',
  },
  {
    id: 'seg-3',
    name: 'Aerodrome Circle → Jawahar Nagar → Talwandi',
    from: [25.1636, 75.8453],
    to: [25.1462, 75.8473],
    status: 'slow',
  },
  {
    id: 'seg-4',
    name: 'Dadabari → Talwandi → City Mall',
    from: [25.1578, 75.8295],
    to: [25.1438, 75.8594],
    status: 'heavy',
  },
];

export const DEFAULT_BASE_FARE = 10;
export const DEFAULT_RATE_PER_KM = 1.5;

export function calculateDynamicFare(
  distanceKm: number,
  baseFare = DEFAULT_BASE_FARE,
  ratePerKm = DEFAULT_RATE_PER_KM
): number {
  return Math.round(baseFare + distanceKm * ratePerKm);
}

export const SEAT_ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
export const SEAT_COLS = [1, 2, 3, 4]; // 1,2 left aisle | 3,4 right aisle

export function getBusById(id: string): Bus | undefined {
  return buses.find((b) => b.id.toLowerCase() === id.toLowerCase());
}

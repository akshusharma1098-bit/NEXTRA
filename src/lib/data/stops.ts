export interface Stop {
  id: string;
  name: string;
  nameHi: string;
  area: string;
  lat: number;
  lng: number;
  popular?: boolean;
  buses: string[];
}

export const KOTA_CENTER: [number, number] = [25.175, 75.850];

export const stops: Stop[] = [
  {
    id: 'talwandi',
    name: 'Talwandi',
    nameHi: 'तलवंडी',
    area: 'Coaching & Residential Hub',
    lat: 25.1462,
    lng: 75.8473,
    popular: true,
    buses: ['EV-07', 'DL-04'],
  },
  {
    id: 'kota-junction',
    name: 'Kota Junction',
    nameHi: 'कोटा जंक्शन',
    area: 'Main Railway Station',
    lat: 25.2226,
    lng: 75.8812,
    popular: true,
    buses: ['EV-01', 'EV-12'],
  },
  {
    id: 'aerodrome-circle',
    name: 'Aerodrome Circle',
    nameHi: 'एरोड्रोम सर्कल',
    area: 'Central Transit Hub',
    lat: 25.1636,
    lng: 75.8453,
    popular: true,
    buses: ['EV-01', 'EV-07'],
  },
  {
    id: 'city-mall',
    name: 'City Mall',
    nameHi: 'सिटी मॉल',
    area: 'Jhalawar Road Commercial',
    lat: 25.1438,
    lng: 75.8594,
    popular: true,
    buses: ['DL-04'],
  },
  {
    id: 'kunhadi',
    name: 'Kunhadi',
    nameHi: 'कुन्हाड़ी',
    area: 'North Chambal Bank',
    lat: 25.1973,
    lng: 75.8331,
    buses: ['EV-12'],
  },
  {
    id: 'landmark-city',
    name: 'Landmark City',
    nameHi: 'लैंडमार्क सिटी',
    area: 'Kunhadi Coaching Zone',
    lat: 25.2041,
    lng: 75.8265,
    buses: ['EV-12'],
  },
  {
    id: 'gumanpura',
    name: 'Gumanpura',
    nameHi: 'गुमानपुरा',
    area: 'Main Market Square',
    lat: 25.1742,
    lng: 75.8456,
    buses: ['EV-01'],
  },
  {
    id: 'jawahar-nagar',
    name: 'Jawahar Nagar',
    nameHi: 'जवाहर नगर',
    area: 'Student District',
    lat: 25.1541,
    lng: 75.8498,
    buses: ['EV-07'],
  },
  {
    id: 'jhalawar-road',
    name: 'Jhalawar Road',
    nameHi: 'झालावाड़ रोड',
    area: 'South Arterial Corridor',
    lat: 25.1495,
    lng: 75.8532,
    buses: ['EV-01'],
  },
  {
    id: 'dadabari',
    name: 'Dadabari',
    nameHi: 'दादाबाड़ी',
    area: 'West Residential Hub',
    lat: 25.1578,
    lng: 75.8295,
    buses: ['DL-04'],
  },
  {
    id: 'rajiv-gandhi-nagar',
    name: 'Rajiv Gandhi Nagar',
    nameHi: 'राजीव गांधी नगर',
    area: 'Indra Vihar / Allen Zone',
    lat: 25.1415,
    lng: 75.8421,
    buses: ['EV-07', 'DL-04'],
  },
];

export function getStopById(id: string): Stop | undefined {
  return stops.find((s) => s.id === id);
}

export function getStopByName(name: string): Stop | undefined {
  return stops.find((s) => s.name.toLowerCase() === name.toLowerCase());
}

/** Haversine distance in kilometers between two coordinates */
export function calculateDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  // Add ~1.35 road-winding multiplier for realistic Kota road distance
  return Math.max(1.2, Number((R * c * 1.35).toFixed(1)));
}

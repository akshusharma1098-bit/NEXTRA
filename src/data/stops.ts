export const stops = [
  { id: 's1', name: 'Talwandi', lat: 25.1462, lng: 75.8473 },
  { id: 's2', name: 'Kota Junction', lat: 25.2226, lng: 75.8812 },
  { id: 's3', name: 'Kunhadi', lat: 25.1973, lng: 75.8331 },
  { id: 's4', name: 'Jawahar Nagar', lat: 25.1541, lng: 75.8498 },
  { id: 's5', name: 'Aerodrome Circle', lat: 25.1636, lng: 75.8453 },
  { id: 's6', name: 'Dadabari', lat: 25.1578, lng: 75.8295 },
  { id: 's7', name: 'Gumanpura', lat: 25.1742, lng: 75.8456 },
  { id: 's8', name: 'Jhalawar Road', lat: 25.1495, lng: 75.8532 },
  { id: 's9', name: 'Landmark City', lat: 25.2041, lng: 75.8265 },
  { id: 's10', name: 'Allen', lat: 25.1519, lng: 75.8479 },
  { id: 's11', name: 'City Mall', lat: 25.1438, lng: 75.8594 },
];

export const busRoutes: Record<string, string[]> = {
  'EV-01': ['s8', 's5', 's7', 's2'],
  'EV-07': ['s1', 's4', 's5'],
  'EV-12': ['s3', 's9', 's2'],
  'DL-04': ['s6', 's1', 's11'],
};

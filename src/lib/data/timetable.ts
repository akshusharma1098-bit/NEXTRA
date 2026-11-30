export interface TimetableEntry {
  id: string;
  busId: string;
  stopId: string;
  stopName: string;
  stopNameHi: string;
  times: string[];
  period: 'Morning' | 'Afternoon' | 'Evening' | 'Night';
  frequencyMin: number;
}

export const timetableEntries: TimetableEntry[] = [
  { id: 'tt-1', busId: 'EV-01', stopId: 'jhalawar-road', stopName: 'Jhalawar Road', stopNameHi: 'झालावाड़ रोड', times: ['07:00', '07:30', '08:00', '09:00', '17:00', '18:30', '20:20'], period: 'Morning', frequencyMin: 15 },
  { id: 'tt-2', busId: 'EV-01', stopId: 'aerodrome-circle', stopName: 'Aerodrome Circle', stopNameHi: 'एरोड्रोम सर्कल', times: ['07:10', '07:40', '08:10', '09:10', '17:10', '18:40', '20:30'], period: 'Morning', frequencyMin: 15 },
  { id: 'tt-3', busId: 'EV-01', stopId: 'gumanpura', stopName: 'Gumanpura', stopNameHi: 'गुमानपुरा', times: ['07:18', '07:48', '08:18', '09:18', '17:18', '18:48', '20:38'], period: 'Afternoon', frequencyMin: 15 },
  { id: 'tt-4', busId: 'EV-01', stopId: 'kota-junction', stopName: 'Kota Junction', stopNameHi: 'कोटा जंक्शन', times: ['07:30', '08:00', '08:30', '09:30', '17:30', '19:00', '20:50'], period: 'Evening', frequencyMin: 15 },

  { id: 'tt-5', busId: 'EV-07', stopId: 'aerodrome-circle', stopName: 'Aerodrome Circle', stopNameHi: 'एरोड्रोम सर्कल', times: ['06:45', '07:15', '08:15', '13:15', '17:45', '19:15', '20:35'], period: 'Morning', frequencyMin: 20 },
  { id: 'tt-6', busId: 'EV-07', stopId: 'jawahar-nagar', stopName: 'Jawahar Nagar', stopNameHi: 'जवाहर नगर', times: ['06:53', '07:23', '08:23', '13:23', '17:53', '19:23', '20:43'], period: 'Afternoon', frequencyMin: 20 },
  { id: 'tt-7', busId: 'EV-07', stopId: 'talwandi', stopName: 'Talwandi', stopNameHi: 'तलवंडी', times: ['07:02', '07:32', '08:32', '13:32', '18:02', '19:32', '20:52'], period: 'Evening', frequencyMin: 20 },
  { id: 'tt-8', busId: 'EV-07', stopId: 'rajiv-gandhi-nagar', stopName: 'Rajiv Gandhi Nagar', stopNameHi: 'राजीव गांधी नगर', times: ['07:08', '07:38', '08:38', '13:38', '18:08', '19:38', '20:58'], period: 'Night', frequencyMin: 20 },

  { id: 'tt-9', busId: 'EV-12', stopId: 'kunhadi', stopName: 'Kunhadi', stopNameHi: 'कुन्हाड़ी', times: ['07:10', '08:10', '10:10', '14:10', '17:10', '19:10', '20:50'], period: 'Morning', frequencyMin: 20 },
  { id: 'tt-10', busId: 'EV-12', stopId: 'landmark-city', stopName: 'Landmark City', stopNameHi: 'लैंडमार्क सिटी', times: ['07:17', '08:17', '10:17', '14:17', '17:17', '19:17', '20:57'], period: 'Afternoon', frequencyMin: 20 },
  { id: 'tt-11', busId: 'EV-12', stopId: 'kota-junction', stopName: 'Kota Junction', stopNameHi: 'कोटा जंक्शन', times: ['07:35', '08:35', '10:35', '14:35', '17:35', '19:35', '21:15'], period: 'Evening', frequencyMin: 20 },

  { id: 'tt-12', busId: 'DL-04', stopId: 'dadabari', stopName: 'Dadabari', stopNameHi: 'दादाबाड़ी', times: ['07:30', '08:30', '12:30', '16:30', '18:30', '21:05'], period: 'Morning', frequencyMin: 25 },
  { id: 'tt-13', busId: 'DL-04', stopId: 'talwandi', stopName: 'Talwandi', stopNameHi: 'तलवंडी', times: ['07:42', '08:42', '12:42', '16:42', '18:42', '21:17'], period: 'Afternoon', frequencyMin: 25 },
  { id: 'tt-14', busId: 'DL-04', stopId: 'rajiv-gandhi-nagar', stopName: 'Rajiv Gandhi Nagar', stopNameHi: 'राजीव गांधी नगर', times: ['07:48', '08:48', '12:48', '16:48', '18:48', '21:23'], period: 'Evening', frequencyMin: 25 },
  { id: 'tt-15', busId: 'DL-04', stopId: 'city-mall', stopName: 'City Mall', stopNameHi: 'सिटी मॉल', times: ['07:58', '08:58', '12:58', '16:58', '18:58', '21:33'], period: 'Night', frequencyMin: 25 },
];

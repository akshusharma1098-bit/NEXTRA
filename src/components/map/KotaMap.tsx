'use client';

import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, CircleMarker } from 'react-leaflet';
import L from 'leaflet';
import { KOTA_CENTER, stops, getStopById } from '@/lib/data/stops';
import { Bus, buses, trafficSegments } from '@/lib/data/buses';
import { CrowdReport } from '@/lib/context/AppContext';

// Custom SVG DivIcons so Leaflet never breaks looking for default PNG marker assets
function createStopIcon(isHighlighted = false) {
  return L.divIcon({
    className: 'custom-stop-icon',
    html: `<div style="width:${isHighlighted ? 16 : 12}px;height:${isHighlighted ? 16 : 12}px;border-radius:9999px;background:${isHighlighted ? '#F5A31A' : '#0B1B2E'};border:2.5px solid #FFF9EC;box-shadow:0 2px 6px rgba(0,0,0,0.35);"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
}

function createBusIcon(code: string, crowdPercent: number, selected: boolean) {
  const bg = crowdPercent < 40 ? '#1F7A6B' : crowdPercent < 70 ? '#F5A31A' : '#EF4444';
  const textCol = crowdPercent < 70 && crowdPercent >= 40 ? '#0B1B2E' : '#FFFFFF';
  return L.divIcon({
    className: 'custom-bus-icon',
    html: `<div style="padding:3px 8px;border-radius:9999px;background:${bg};color:${textCol};font-weight:800;font-size:11px;border:2px solid ${selected ? '#0B1B2E' : '#FFFFFF'};box-shadow:0 4px 12px rgba(0,0,0,0.35);white-space:nowrap;transform:${selected ? 'scale(1.15)' : 'scale(1)'};">🚌 ${code}</div>`,
    iconSize: [72, 26],
    iconAnchor: [36, 13],
  });
}

function createReportIcon() {
  return L.divIcon({
    className: 'custom-report-icon',
    html: `<div style="width:22px;height:22px;border-radius:9999px;background:#F5A31A;color:#0B1B2E;font-weight:900;font-size:12px;display:flex;align-items:center;justify-content:center;border:2px solid #0B1B2E;box-shadow:0 2px 8px rgba(0,0,0,0.3);">!</div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
}

interface KotaMapProps {
  mode: 'live' | 'route';
  routeCoordinates?: [number, number][];
  highlightedStops?: string[];
  selectedBusId?: string | null;
  onSelectBus?: (bus: Bus) => void;
  reports?: CrowdReport[];
  heightClass?: string;
}

export default function KotaMap({
  mode,
  routeCoordinates,
  highlightedStops = [],
  selectedBusId,
  onSelectBus,
  reports = [],
  heightClass = 'h-[440px]',
}: KotaMapProps) {
  const [tick, setTick] = useState(0);

  // Smoothly move simulated buses along their routes every 1.2s in live mode
  useEffect(() => {
    if (mode !== 'live') return;
    const id = setInterval(() => {
      setTick((t) => t + 1);
    }, 1200);
    return () => clearInterval(id);
  }, [mode]);

  const busPositions = useMemo(() => {
    return buses.map((bus, busIdx) => {
      const coords = bus.stopIds
        .map((sid) => getStopById(sid))
        .filter(Boolean)
        .map((s) => [s!.lat, s!.lng] as [number, number]);

      if (coords.length < 2) {
        return { bus, position: KOTA_CENTER };
      }
      // Interpolate smoothly along segments
      const progress = ((tick * 0.08 + busIdx * 0.35) % (coords.length - 1));
      const segIdx = Math.floor(progress);
      const frac = progress - segIdx;
      const p1 = coords[segIdx];
      const p2 = coords[Math.min(segIdx + 1, coords.length - 1)];
      const lat = p1[0] + (p2[0] - p1[0]) * frac;
      const lng = p1[1] + (p2[1] - p1[1]) * frac;
      return { bus, position: [lat, lng] as [number, number] };
    });
  }, [tick]);

  return (
    <div className={`w-full ${heightClass} rounded-2xl overflow-hidden border border-gray-200 dark:border-slate-700 shadow-sm relative`}>
      <MapContainer
        center={KOTA_CENTER}
        zoom={13}
        scrollWheelZoom={false}
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Traffic-colored corridors in Live mode */}
        {mode === 'live' &&
          trafficSegments.map((seg) => {
            const color =
              seg.status === 'clear' ? '#22C55E' : seg.status === 'slow' ? '#F59E0B' : '#EF4444';
            return (
              <Polyline
                key={seg.id}
                positions={[seg.from, seg.to]}
                pathOptions={{ color, weight: 6, opacity: 0.75 }}
              >
                <Popup>
                  <div className="text-xs font-sans">
                    <div className="font-bold">{seg.name}</div>
                    <div>Traffic: <span className="uppercase font-semibold">{seg.status}</span> (Simulated)</div>
                  </div>
                </Popup>
              </Polyline>
            );
          })}

        {/* Selected Route Polyline in Route Finder mode */}
        {mode === 'route' && routeCoordinates && routeCoordinates.length >= 2 && (
          <>
            <Polyline
              positions={routeCoordinates}
              pathOptions={{ color: '#064B73', weight: 7, opacity: 0.9 }}
            />
            <Polyline
              positions={routeCoordinates}
              pathOptions={{ color: '#F5A31A', weight: 3, dashArray: '8 8' }}
            />
          </>
        )}

        {/* 11 Kota Stop Markers */}
        {stops.map((stop) => {
          const isHighlighted = highlightedStops.some(
            (name) => name.toLowerCase() === stop.name.toLowerCase()
          );
          return (
            <Marker
              key={stop.id}
              position={[stop.lat, stop.lng]}
              icon={createStopIcon(isHighlighted)}
            >
              <Popup>
                <div className="text-xs font-sans space-y-1">
                  <div className="font-bold text-sm">{stop.name}</div>
                  <div className="text-gray-500">{stop.area}</div>
                  <div className="font-semibold text-teal">Buses: {stop.buses.join(', ')}</div>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* Moving Simulated Bus Markers */}
        {mode === 'live' &&
          busPositions.map(({ bus, position }) => (
            <Marker
              key={bus.id}
              position={position}
              icon={createBusIcon(bus.code, bus.crowdPercent, selectedBusId === bus.id)}
              eventHandlers={{
                click: () => onSelectBus?.(bus),
              }}
            >
              <Popup>
                <div className="text-xs font-sans space-y-1">
                  <div className="font-bold text-sm">{bus.name}</div>
                  <div>ETA: {bus.etaMinutes} min • Crowd: {bus.crowdPercent}%</div>
                  <div>Free seats: {bus.freeSeats} • Fare: ₹{bus.demoFare}</div>
                </div>
              </Popup>
            </Marker>
          ))}

        {/* Rider Crowd Reports */}
        {mode === 'live' &&
          reports.map((rep) => (
            <Marker
              key={rep.id}
              position={[rep.lat, rep.lng]}
              icon={createReportIcon()}
            >
              <Popup>
                <div className="text-xs font-sans space-y-1 max-w-[180px]">
                  <div className="font-bold text-orange">Rider Report • {rep.busId}</div>
                  <div>Stop: {rep.stopName}</div>
                  <div>Crowd: <b>{rep.crowdLevel}</b> | Traffic: <b>{rep.trafficLevel}</b></div>
                  {rep.note && <div className="italic text-gray-600">&ldquo;{rep.note}&rdquo;</div>}
                  <div className="text-[10px] text-gray-400">{rep.timestamp}</div>
                </div>
              </Popup>
            </Marker>
          ))}

        {/* Route Endpoint Pulse Rings */}
        {mode === 'route' &&
          routeCoordinates &&
          routeCoordinates.length >= 2 &&
          [routeCoordinates[0], routeCoordinates[routeCoordinates.length - 1]].map((pos, idx) => (
            <CircleMarker
              key={idx}
              center={pos}
              radius={10}
              pathOptions={{ color: idx === 0 ? '#1F7A6B' : '#F5A31A', fillOpacity: 0.35 }}
            />
          ))}
      </MapContainer>
    </div>
  );
}

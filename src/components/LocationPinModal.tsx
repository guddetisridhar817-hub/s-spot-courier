import {useEffect, useRef, useState} from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {Check, Crosshair, MapPin, X} from 'lucide-react';

export interface MapCoords {
  lat: number;
  lng: number;
}

const DEFAULT_CENTER: MapCoords = {
  lat: 17.3366, // Vanasthalipuram, East Hyderabad
  lng: 78.5675,
};

function createPinIcon(mode: 'pickup' | 'drop') {
  const color = mode === 'pickup' ? '#ea580c' : '#16a34a';
  const label = mode === 'pickup' ? 'P' : 'D';
  return L.divIcon({
    className: 'sspot-leaflet-pin',
    html: `<div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
      <div style="width:34px;height:34px;border-radius:9999px 9999px 9999px 0;transform:rotate(-45deg);background:${color};border:3px solid #ffffff;box-shadow:0 4px 12px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;">
        <span style="transform:rotate(45deg);color:#ffffff;font-weight:800;font-size:13px;font-family:sans-serif;">${label}</span>
      </div>
    </div>`,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });
}

export default function LocationPinModal({
  mode,
  initialCoords,
  fallbackCenter,
  onClose,
  onConfirm,
}: {
  mode: 'pickup' | 'drop' | null;
  initialCoords?: MapCoords | null;
  fallbackCenter?: MapCoords | null;
  onClose: () => void;
  onConfirm: (mode: 'pickup' | 'drop', coords: MapCoords, mapsLink: string) => void;
}) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const [pinCoords, setPinCoords] = useState<MapCoords>(DEFAULT_CENTER);
  const [locating, setLocating] = useState(false);
  const [gpsStatus, setGpsStatus] = useState('');

  const locateCurrentGPS = () => {
    setGpsStatus('');
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsStatus('GPS సపోర్ట్ లేదు — దయచేసి మ్యాప్ మీద క్లిక్ చేసి పిన్ సెట్ చేయండి.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next: MapCoords = {
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        };
        setPinCoords(next);
        if (mapRef.current && markerRef.current) {
          mapRef.current.setView([next.lat, next.lng], 16);
          markerRef.current.setLatLng([next.lat, next.lng]);
        }
        setLocating(false);
        setGpsStatus('లైవ్ GPS లొకేషన్ గుర్తించబడింది.');
      },
      () => {
        setLocating(false);
        setGpsStatus('GPS ఆన్ చేయండి లేదా మ్యాప్ మీద మీరే పిన్ కదిలించి సెట్ చేయండి.');
      },
      {enableHighAccuracy: true, timeout: 9000}
    );
  };

  useEffect(() => {
    if (!mode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, onClose]);

  useEffect(() => {
    if (!mode || !mapContainerRef.current) return;

    const startCenter = initialCoords || fallbackCenter || DEFAULT_CENTER;
    const zoom = initialCoords || fallbackCenter ? 15 : 13;
    setPinCoords(startCenter);
    setGpsStatus('');

    const map = L.map(mapContainerRef.current, {
      center: [startCenter.lat, startCenter.lng],
      zoom,
    });
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
      maxZoom: 19,
    }).addTo(map);

    const marker = L.marker([startCenter.lat, startCenter.lng], {
      draggable: true,
      icon: createPinIcon(mode),
    }).addTo(map);
    markerRef.current = marker;

    marker.on('dragend', () => {
      const pos = marker.getLatLng();
      setPinCoords({
        lat: Number(pos.lat.toFixed(6)),
        lng: Number(pos.lng.toFixed(6)),
      });
      setGpsStatus('');
    });

    map.on('click', (e: L.LeafletMouseEvent) => {
      const next: MapCoords = {
        lat: Number(e.latlng.lat.toFixed(6)),
        lng: Number(e.latlng.lng.toFixed(6)),
      };
      setPinCoords(next);
      marker.setLatLng([next.lat, next.lng]);
      setGpsStatus('');
    });

    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    if (mode === 'pickup' && !initialCoords) {
      locateCurrentGPS();
    }

    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [mode]);

  if (!mode) return null;

  const isPickup = mode === 'pickup';
  const mapsLink = `https://www.google.com/maps?q=${pinCoords.lat.toFixed(6)},${pinCoords.lng.toFixed(6)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/75 p-0 sm:p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-pin-modal-title"
      data-testid="location-pin-modal"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-t-2xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
              <MapPin size={14} />
              {isPickup ? 'Pickup Pin · పిక్అప్ పాయింట్' : 'Drop Pin · డ్రాప్ పాయింట్'}
            </p>
            <h3
              id="location-pin-modal-title"
              className="mt-0.5 font-display text-lg font-extrabold text-slate-900"
            >
              {isPickup ? 'పికప్ లొకేషన్ పిన్ సెట్ చేయండి' : 'డ్రాప్ లొకేషన్ పిన్ సెట్ చేయండి'}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              మ్యాప్ మీద క్లిక్ చేయండి లేదా పిన్ (Pin) కదిలించి కన్ఫర్మ్ నొక్కండి
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close map modal"
            data-testid="close-map-modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={locateCurrentGPS}
            disabled={locating}
            data-testid="map-modal-gps-btn"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1976d2] px-3 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#1565c0] disabled:opacity-60 cursor-pointer"
          >
            <Crosshair size={14} />
            <span>
              {locating ? 'లొకేషన్ తీసుకుంటోంది…' : '🎯 నా ప్రస్తుత లైవ్ లొకేషన్ తీసుకోండి'}
            </span>
          </button>

          <span className="font-mono text-[11px] font-semibold text-slate-600 tabular-nums">
            {pinCoords.lat.toFixed(5)}, {pinCoords.lng.toFixed(5)}
          </span>
        </div>

        {gpsStatus && (
          <p className="mt-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-[11px] font-medium text-blue-900">
            {gpsStatus}
          </p>
        )}

        <div
          ref={mapContainerRef}
          data-testid="leaflet-pin-map"
          className="mt-3 h-[300px] sm:h-[330px] w-full overflow-hidden rounded-xl border border-slate-300 bg-slate-100"
        />

        <div className="mt-4 flex items-center gap-2.5">
          <button
            type="button"
            onClick={onClose}
            data-testid="map-modal-cancel"
            className="flex-1 rounded-xl bg-rose-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-rose-700 cursor-pointer"
          >
            రద్దు (Cancel)
          </button>
          <button
            type="button"
            onClick={() => onConfirm(mode, pinCoords, mapsLink)}
            data-testid="map-modal-confirm"
            className="inline-flex flex-[2] items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1ebe57] cursor-pointer"
          >
            <Check size={16} />
            <span>✅ ఈ లొకేషన్ కన్ఫర్మ్ చేయండి</span>
          </button>
        </div>
      </div>
    </div>
  );
}

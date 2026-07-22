import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ShieldAlert, Wind, Activity, Loader2, MapPin, Layers, Save } from 'lucide-react';

const customIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  className: 'hue-rotate-[200deg] saturate-[2]'
});

const THEMES = {
  dark: { url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', name: 'Dark Radar' },
  light: { url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', name: 'Light Tactical' },
  satellite: { url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', name: 'Satellite Uplink' }
};

const LOCATIONS = [
  { name: 'Metropolis', lat: 40.7128, lng: -74.0060 },
  { name: 'Mumbai HQ', lat: 19.0760, lng: 72.8777 },
  { name: 'London Node', lat: 51.5074, lng: -0.1278 },
  { name: 'Tokyo Grid', lat: 35.6762, lng: 139.6503 }
];

// Helper to update map center dynamically
function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  map.setView(center);
  return null;
}

export default function LiveMap() {
  const [hotspots, setHotspots] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  // Settings State
  const [mapTheme, setMapTheme] = useState('dark');
  const [center, setCenter] = useState<[number, number]>([19.0760, 72.8777]);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    // Fetch Hotspots and Map Settings
    Promise.all([
      fetch('http://localhost:3000/api/aqi/hotspots').then(r => r.json()),
      fetch('http://localhost:3000/api/settings').then(r => r.json())
    ])
    .then(([hotspotsData, settingsData]) => {
      setHotspots(hotspotsData);
      if (settingsData.system) {
        setMapTheme(settingsData.system.mapTheme || 'dark');
        setCenter([settingsData.system.defaultLat || 19.0760, settingsData.system.defaultLng || 72.8777]);
      }
      setLoading(false);
    })
    .catch(err => {
      console.error('Failed to load map data:', err);
      setLoading(false);
    });
  }, []);

  const saveSettings = async () => {
    setSaving(true);
    try {
      await fetch('http://localhost:3000/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system: {
            mapTheme,
            defaultLat: center[0],
            defaultLng: center[1]
          }
        })
      });
      setShowSettings(false);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="w-full flex-1 flex items-center justify-center min-h-[600px]"><Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary-blue)]" /></div>;
  }

  return (
    <div className="w-full flex-1 relative min-h-[600px]">
      {/* Title Panel */}
      <div className="absolute top-6 left-6 z-[1000] glass-panel px-6 py-4">
        <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)] flex items-center gap-2">
          <Activity className="w-6 h-6 text-[var(--color-primary-green)]" />
          Geo Intelligence
        </h1>
        <p className="text-[var(--color-text-secondary)] text-sm mt-1">Real-time planetary telemetry</p>
      </div>

      {/* Settings Panel */}
      <div className="absolute top-6 right-6 z-[1000]">
        <button 
          onClick={() => setShowSettings(!showSettings)}
          className="glass-panel px-4 py-2 flex items-center gap-2 hover:border-[var(--color-primary-blue)] transition-colors mb-2"
        >
          <Layers className="w-4 h-4 text-[var(--color-primary-blue)]" />
          <span className="font-medium text-sm">Map Config</span>
        </button>

        {showSettings && (
          <div className="glass-panel p-4 w-64 animate-in fade-in slide-in-from-top-2">
            <div className="mb-4">
              <label className="text-xs text-[var(--color-text-secondary)] font-medium mb-2 flex items-center gap-1"><Layers className="w-3 h-3" /> Map Theme</label>
              <div className="space-y-2">
                {Object.entries(THEMES).map(([key, theme]) => (
                  <button
                    key={key}
                    onClick={() => setMapTheme(key)}
                    className={`w-full text-left px-3 py-2 text-sm rounded-lg border transition-colors ${mapTheme === key ? 'border-[var(--color-primary-blue)] bg-[var(--color-primary-blue)]/10 text-[var(--color-text-primary)]' : 'border-white/10 hover:border-white/30 text-[var(--color-text-secondary)]'}`}
                  >
                    {theme.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="text-xs text-[var(--color-text-secondary)] font-medium mb-2 flex items-center gap-1"><MapPin className="w-3 h-3" /> Target Location</label>
              <div className="space-y-2">
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc.name}
                    onClick={() => setCenter([loc.lat, loc.lng])}
                    className={`w-full text-left px-3 py-2 text-sm rounded-lg border transition-colors ${center[0] === loc.lat ? 'border-[var(--color-primary-green)] bg-[var(--color-primary-green)]/10 text-[var(--color-text-primary)]' : 'border-white/10 hover:border-white/30 text-[var(--color-text-secondary)]'}`}
                  >
                    {loc.name}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={saveSettings}
              disabled={saving}
              className="w-full mt-2 bg-gradient-to-r from-[var(--color-primary-blue)] to-[var(--color-light-blue)] text-white text-sm font-bold py-2 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save Config to DB
            </button>
          </div>
        )}
      </div>

      <MapContainer 
        center={center} 
        zoom={12} 
        className="w-full h-full z-0 bg-[#08121D]"
        zoomControl={false}
      >
        <ChangeView center={center} />
        <TileLayer
          className={mapTheme === 'dark' ? 'dark-map-tiles' : ''}
          attribution='&copy; OpenStreetMap/Esri'
          url={THEMES[mapTheme as keyof typeof THEMES].url}
        />
        
        {hotspots.map((spot) => (
          <React.Fragment key={spot.id}>
            <Circle 
              center={[spot.coords[0], spot.coords[1]]} 
              radius={800}
              pathOptions={{ 
                color: spot.aqi > 150 ? 'var(--color-aqi-very-poor)' : spot.aqi > 100 ? 'var(--color-aqi-poor)' : 'var(--color-aqi-good)',
                fillColor: spot.aqi > 150 ? 'var(--color-aqi-very-poor)' : spot.aqi > 100 ? 'var(--color-aqi-poor)' : 'var(--color-aqi-good)',
                fillOpacity: 0.2,
                weight: 1
              }}
              className="animate-pulse"
            />
            <Marker position={[spot.coords[0], spot.coords[1]]} icon={customIcon}>
              <Popup className="glass-popup">
                <div className="p-1">
                  <div className="font-bold text-sm">{spot.name}</div>
                  <div className="text-[var(--color-text-secondary)] text-xs mt-1">AQI: <span className="text-[var(--color-text-primary)] font-bold">{spot.aqi}</span></div>
                </div>
              </Popup>
            </Marker>
          </React.Fragment>
        ))}
      </MapContainer>

      {/* Radar Scan Overlay - Hide if on light theme so it doesn't clash */}
      {mapTheme === 'dark' && (
        <div className="absolute inset-0 pointer-events-none z-[500] flex items-center justify-center overflow-hidden">
          <div className="w-[150vw] h-[150vw] md:w-[100vw] md:h-[100vw] rounded-full border border-[var(--color-primary-blue)]/10 bg-[conic-gradient(from_0deg,transparent_80%,rgba(13,95,216,0.1)_100%)] animate-radar mix-blend-screen" />
        </div>
      )}

      {/* Wind Particles Overlay (CSS visual only) */}
      <div className="absolute inset-0 pointer-events-none z-[400] overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <div 
            key={i}
            className={`absolute h-px w-12 blur-[1px] ${mapTheme === 'light' ? 'bg-black/20' : 'bg-white/20'}`}
            style={{
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animation: `particle-drift ${Math.random() * 4 + 3}s linear infinite`,
              transform: 'rotate(15deg)'
            }}
          />
        ))}
      </div>
    </div>
  );
}

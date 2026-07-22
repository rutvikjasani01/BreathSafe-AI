import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Wind, AlertTriangle, Droplets, Thermometer, ShieldAlert, Navigation, Loader2 } from 'lucide-react';

export default function Dashboard() {
  const [current, setCurrent] = useState<any>(null);
  const [hotspots, setHotspots] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:3000/api/aqi/current').then(r => r.json()),
      fetch('http://localhost:3000/api/aqi/hotspots').then(r => r.json())
    ]).then(([currentData, hotspotsData]) => {
      setCurrent(currentData);
      setHotspots(hotspotsData);
      setLoading(false);
    }).catch(err => {
      console.error('Failed to load dashboard data:', err);
      setLoading(false);
    });
  }, []);

  if (loading || !current) {
    return <div className="w-full flex-1 flex items-center justify-center min-h-[600px]"><Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary-blue)]" /></div>;
  }

  return (
    <div className="w-full flex-1 relative p-6 flex flex-col items-center justify-center min-h-[600px]">
      
      {/* Header Info */}
      <div className="absolute top-6 left-6 z-20">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text-primary)] mb-2">Central Command</h1>
        <div className="flex items-center gap-3 glass-panel rounded-full px-4 py-1.5 border-[var(--color-primary-green)]/30">
          <span className="w-2 h-2 rounded-full bg-[var(--color-primary-green)] animate-pulse" />
          <span className="text-sm font-medium text-[var(--color-primary-green)]">Live Feed Active</span>
        </div>
      </div>

      {/* Orbiting Modules Setup */}
      <div className="relative w-full max-w-[1200px] aspect-video flex items-center justify-center">
        
        {/* Central 3D-Style Map Element */}
        <motion.div 
          className="absolute z-10 w-64 h-64 md:w-96 md:h-96 rounded-full border border-[var(--color-primary-blue)]/40 bg-[var(--color-app-surface)]/80 shadow-[0_0_50px_rgba(13,95,216,0.3)] backdrop-blur-3xl flex items-center justify-center overflow-hidden"
          animate={{ rotateX: [20, 25, 20], rotateY: [-10, 10, -10] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          style={{ perspective: 1000 }}
        >
          {/* Radar Sweep Effect */}
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_70%,rgba(13,95,216,0.5)_100%)] animate-radar" />
          
          {/* Grid Map Background */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDUgTCAyMCA1IE0gNSAwIEwgNSAyMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-70" style={{ transform: 'rotateX(60deg) scale(2)' }} />

          {/* Central Hologram Icon */}
          <ShieldAlert className="w-16 h-16 text-[var(--color-light-blue)] drop-shadow-[0_0_15px_rgba(44,143,255,0.8)] z-10" />
        </motion.div>

        {/* Orbiting Ring (Visual) */}
        <div className="absolute w-[80%] h-[80%] border border-white/5 rounded-full animate-rotate-slow pointer-events-none" />

        {/* Floating Modules */}
        
        {/* Module 1: AQI Score (Top Left) */}
        <motion.div 
          className="absolute top-[10%] left-[10%] z-20 glass-panel p-5 w-64 animate-float"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-[var(--color-primary-green)]/20 flex items-center justify-center">
              <Activity className="w-4 h-4 text-[var(--color-primary-green)]" />
            </div>
            <h3 className="text-sm text-[var(--color-text-secondary)] font-medium">City AQI Index</h3>
          </div>
          <div className="text-5xl font-bold text-[var(--color-text-primary)] tracking-tighter">{current.aqi}</div>
          <div className="text-xs text-[var(--color-primary-green)] mt-2">Optimal Conditions</div>
        </motion.div>

        {/* Module 2: Weather (Top Right) */}
        <motion.div 
          className="absolute top-[15%] right-[10%] z-20 glass-panel p-5 w-56 animate-float-slow"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Thermometer className="w-5 h-5 text-[var(--color-text-secondary)]" />
            <h3 className="text-sm text-[var(--color-text-secondary)] font-medium">Atmosphere</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-2xl font-bold text-[var(--color-text-primary)]">{current.temp}°C</div>
              <div className="text-[10px] text-[var(--color-text-secondary)] uppercase tracking-wider">Temp</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[var(--color-text-primary)]">{current.humidity}%</div>
              <div className="text-[10px] text-[var(--color-text-secondary)] uppercase tracking-wider">Humidity</div>
            </div>
          </div>
        </motion.div>

        {/* Module 3: Active Alerts (Bottom Right) */}
        <motion.div 
          className="absolute bottom-[20%] right-[15%] z-20 glass-panel p-5 w-72 animate-float"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[var(--color-aqi-very-poor)]" />
              <h3 className="text-sm text-[var(--color-text-secondary)] font-medium">Critical Alerts</h3>
            </div>
            <span className="bg-[var(--color-aqi-very-poor)] text-[var(--color-text-primary)] text-xs px-2 py-0.5 rounded-full font-bold">2</span>
          </div>
          <div className="space-y-3">
            {hotspots.filter(h => h.aqi > 150).map(spot => (
              <div key={spot.id} className="flex items-center justify-between bg-white/5 p-2 rounded-lg border border-white/5">
                <span className="text-sm text-[var(--color-text-primary)]">{spot.name}</span>
                <span className="text-sm font-bold text-[var(--color-aqi-very-poor)]">{spot.aqi} AQI</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Module 4: Pollutants (Bottom Left) */}
        <motion.div 
          className="absolute bottom-[15%] left-[5%] z-20 glass-panel p-5 w-64 animate-float-slow"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Wind className="w-5 h-5 text-[var(--color-light-blue)]" />
            <h3 className="text-sm text-[var(--color-text-secondary)] font-medium">Particulates</h3>
          </div>
          <div className="flex items-end gap-2">
            <div className="text-4xl font-bold text-[var(--color-text-primary)]">{current.pm25}</div>
            <div className="text-sm text-[var(--color-text-secondary)] mb-1">µg/m³ PM2.5</div>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-[var(--color-primary-blue)] w-[40%] rounded-full shadow-[0_0_10px_rgba(13,95,216,0.8)]" />
          </div>
        </motion.div>

        {/* SVG Connecting Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <defs>
            <linearGradient id="lineGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--color-primary-blue)" stopOpacity="0.6" />
              <stop offset="100%" stopColor="var(--color-primary-blue)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Static representations of connections to modules */}
          <path d="M 40% 50% L 20% 20%" stroke="url(#lineGlow)" strokeWidth="1" strokeDasharray="4 4" className="animate-pulse" />
          <path d="M 60% 40% L 80% 25%" stroke="url(#lineGlow)" strokeWidth="1" strokeDasharray="4 4" className="animate-pulse" />
          <path d="M 60% 60% L 75% 75%" stroke="url(#lineGlow)" strokeWidth="1" strokeDasharray="4 4" className="animate-pulse" />
          <path d="M 40% 60% L 20% 80%" stroke="url(#lineGlow)" strokeWidth="1" strokeDasharray="4 4" className="animate-pulse" />
        </svg>

      </div>
    </div>
  );
}

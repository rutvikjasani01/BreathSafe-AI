import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Crosshair, Navigation, AlertTriangle, CheckCircle2, ShieldAlert, Loader2 } from 'lucide-react';

export default function Enforcement() {
  const [missions, setMissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3000/api/aqi/hotspots')
      .then(r => r.json())
      .then(data => {
        // Map hotspots with high AQI into actionable missions
        const mapped = data.filter((h: any) => h.aqi > 50).map((spot: any) => ({
          id: spot.id,
          location: spot.name,
          issue: spot.aqi > 150 ? 'Unregulated Emissions Detected' : spot.aqi > 100 ? 'Heavy Traffic Congestion' : 'Excessive Dust Levels',
          priority: spot.aqi > 150 ? 'Critical' : spot.aqi > 100 ? 'High' : 'Medium',
          color: spot.aqi > 150 ? 'var(--color-aqi-severe)' : spot.aqi > 100 ? 'var(--color-aqi-very-poor)' : 'var(--color-aqi-poor)'
        }));
        
        // If no high AQI spots, provide a default drill mission
        if (mapped.length === 0) {
          mapped.push({ id: 999, location: 'Sector 7G', issue: 'Routine Inspection Drill', priority: 'Low', color: 'var(--color-primary-green)' });
        }
        
        setMissions(mapped.slice(0, 5)); // show top 5
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="w-full flex-1 flex items-center justify-center min-h-[600px]"><Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary-blue)]" /></div>;
  }

  return (
    <div className="w-full flex-1 relative p-6 flex flex-col md:flex-row gap-6 min-h-[600px]">
      
      {/* Left Column - Missions */}
      <div className="w-full md:w-1/3 flex flex-col gap-4 relative z-20">
        <div className="mb-4">
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text-primary)] mb-2 flex items-center gap-3">
            <Crosshair className="w-8 h-8 text-[var(--color-aqi-very-poor)]" />
            Tactical Response
          </h1>
          <p className="text-[var(--color-text-secondary)]">Automated enforcement dispatch</p>
        </div>

        <div className="flex-1 overflow-y-auto pr-2 space-y-4">
          {missions.map((mission, idx) => (
            <motion.div 
              key={mission.id}
              className="glass-panel p-5 cursor-pointer hover:border-[var(--color-primary-blue)]/50 transition-colors relative overflow-hidden group"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              {/* Highlight bar */}
              <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: mission.color }} />
              
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-[var(--color-text-primary)] text-lg">{mission.location}</h3>
                <span className="text-xs px-2 py-1 rounded border" style={{ color: mission.color, borderColor: `${mission.color}50`, backgroundColor: `${mission.color}10` }}>
                  {mission.priority}
                </span>
              </div>
              <p className="text-[var(--color-text-secondary)] text-sm mb-4">{mission.issue}</p>
              
              <div className="flex items-center gap-2">
                <button className="bg-white/5 hover:bg-white/10 text-[var(--color-text-primary)] text-xs px-3 py-1.5 rounded-full flex items-center gap-2 transition-colors border border-white/10">
                  <Navigation className="w-3 h-3" /> Dispatch Team
                </button>
                <button className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] text-xs px-3 py-1.5 rounded-full flex items-center gap-2 transition-colors">
                  View Intel
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right Column - Tactical Map view (Stylized CSS map) */}
      <div className="flex-1 relative glass-panel rounded-[var(--radius-2xl)] overflow-hidden flex items-center justify-center bg-[var(--color-app-surface)]/40">
        
        {/* Stylized Grid and Radar */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSg1MywgMjEyLCAxNDAsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-50" style={{ transform: 'perspective(1000px) rotateX(45deg) scale(1.5)', transformOrigin: 'top' }} />
        
        {/* Headquarters */}
        <motion.div 
          className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[var(--color-primary-blue)] border-2 border-white flex items-center justify-center shadow-[0_0_20px_rgba(13,95,216,0.8)] z-20"
          animate={{ boxShadow: ['0 0 20px rgba(13,95,216,0.8)', '0 0 40px rgba(13,95,216,0.4)', '0 0 20px rgba(13,95,216,0.8)'] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ShieldAlert className="w-4 h-4 text-[var(--color-text-primary)]" />
        </motion.div>

        {/* Animated Routes to Mission Points */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" style={{ transform: 'perspective(1000px) rotateX(45deg) scale(1.5)', transformOrigin: 'top' }}>
          {missions.map((mission, idx) => {
            const x = 50 + (idx - 1) * 20; // 30, 50, 70
            const y = 30 + Math.random() * 20; // random height
            return (
              <g key={mission.id}>
                {/* Target Marker */}
                <circle cx={`${x}%`} cy={`${y}%`} r="6" fill={mission.color} className="animate-pulse" />
                <circle cx={`${x}%`} cy={`${y}%`} r="12" fill="none" stroke={mission.color} strokeWidth="1" opacity="0.5" />
                
                {/* Connecting Route */}
                <motion.path 
                  d={`M 50 75 Q ${x} 50 ${x} ${y}`} 
                  fill="none" 
                  stroke={mission.color} 
                  strokeWidth="2" 
                  strokeDasharray="4 4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            );
          })}
        </svg>

        <div className="absolute top-4 right-4 glass-panel px-4 py-2 flex items-center gap-2 border-[var(--color-aqi-severe)]/30">
          <AlertTriangle className="w-4 h-4 text-[var(--color-aqi-severe)]" />
          <span className="text-xs font-bold text-[var(--color-text-primary)]">Live Interception Tracking</span>
        </div>
      </div>
    </div>
  );
}

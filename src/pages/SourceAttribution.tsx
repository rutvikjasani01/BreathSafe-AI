import React from 'react';
import { motion } from 'framer-motion';
import { Target, Car, Factory, Building2, Flame, CloudFog } from 'lucide-react';

const sources = [
  { id: 'traffic', name: 'Vehicular Emissions', icon: Car, value: 45, color: '#0D5FD8', angle: 0 },
  { id: 'industry', name: 'Industrial Zones', icon: Factory, value: 25, color: '#18C964', angle: 72 },
  { id: 'construction', name: 'Construction Dust', icon: Building2, value: 15, color: '#FFD54F', angle: 144 },
  { id: 'biomass', name: 'Waste Burning', icon: Flame, value: 10, color: '#FF5B5B', angle: 216 },
  { id: 'natural', name: 'Natural Dust', icon: CloudDust, value: 5, color: '#B8C4D5', angle: 288 },
];

export default function SourceAttribution() {
  return (
    <div className="w-full h-full relative p-6 flex items-center justify-center overflow-hidden">
      
      <div className="absolute top-6 left-6 z-20">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text-primary)] mb-2 flex items-center gap-3">
          <Target className="w-8 h-8 text-[var(--color-primary-green)]" />
          Source Attribution
        </h1>
        <p className="text-[var(--color-text-secondary)]">AI-driven real-time ecosystem analysis</p>
      </div>

      <div className="relative w-[500px] h-[500px] flex items-center justify-center">
        
        {/* Orbital Rings */}
        <div className="absolute inset-0 border-[2px] border-[var(--color-border-color)] rounded-full animate-rotate-slow" />
        <div className="absolute inset-10 border-[1px] border-[var(--color-border-color)] rounded-full border-dashed" />
        <div className="absolute inset-20 border-[1px] border-[var(--color-border-color)]/30 rounded-full" />
        
        {/* Central Hub */}
        <motion.div 
          className="absolute z-20 w-40 h-40 rounded-full bg-[var(--color-app-surface)]/80 backdrop-blur-xl border border-[var(--color-primary-blue)]/50 shadow-[0_0_40px_rgba(13,95,216,0.2)] flex flex-col items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <div className="text-5xl font-extrabold text-[var(--color-text-primary)]">164</div>
          <div className="text-xs text-[var(--color-text-secondary)] uppercase tracking-widest mt-1">Total AQI</div>
        </motion.div>

        {/* Orbiting Sources */}
        {sources.map((source, i) => {
          const radius = 250;
          const x = Math.cos((source.angle * Math.PI) / 180) * radius;
          const y = Math.sin((source.angle * Math.PI) / 180) * radius;
          const Icon = source.icon;

          return (
            <motion.div
              key={source.id}
              className="absolute z-30"
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{ x, y, opacity: 1 }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 50 }}
            >
              <motion.div 
                className="group relative flex items-center justify-center w-16 h-16 rounded-full cursor-pointer"
                style={{
                  backgroundColor: `${source.color}20`,
                  border: `1px solid ${source.color}50`,
                  backdropFilter: 'blur(10px)'
                }}
                whileHover={{ scale: 1.2, zIndex: 50 }}
              >
                <Icon className="w-6 h-6" style={{ color: source.color }} />
                
                {/* Connecting Line to Center */}
                <svg className="absolute top-1/2 left-1/2 w-full h-full pointer-events-none -z-10" style={{ transform: 'translate(-50%, -50%)', overflow: 'visible' }}>
                  <line x1="0" y1="0" x2={-x} y2={-y} stroke={source.color} strokeOpacity="0.3" strokeDasharray="4 4" strokeWidth="2" />
                </svg>

                {/* Expanded Details on Hover */}
                <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[var(--color-app-surface)]/90 backdrop-blur-xl border border-[var(--color-border-color)] p-4 rounded-2xl w-48 shadow-2xl pointer-events-none">
                  <h4 className="text-[var(--color-text-primary)] font-bold text-sm mb-1">{source.name}</h4>
                  <div className="text-3xl font-extrabold" style={{ color: source.color }}>{source.value}%</div>
                  <div className="text-[10px] text-[var(--color-text-secondary)] mt-2">AI Confidence: {(Math.random() * 5 + 90).toFixed(1)}%</div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}

      </div>
    </div>
  );
}

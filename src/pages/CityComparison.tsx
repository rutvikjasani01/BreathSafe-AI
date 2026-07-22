import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe2 } from 'lucide-react';

const cities = [
  { id: 'mumbai', name: 'Mumbai', aqi: 164, population: 20, color: 'var(--color-aqi-very-poor)', trend: '+12%', size: 180 },
  { id: 'delhi', name: 'New Delhi', aqi: 312, population: 32, color: 'var(--color-aqi-severe)', trend: '+5%', size: 220 },
  { id: 'bengaluru', name: 'Bengaluru', aqi: 85, population: 13, color: 'var(--color-aqi-good)', trend: '-2%', size: 140 },
  { id: 'chennai', name: 'Chennai', aqi: 112, population: 11, color: 'var(--color-aqi-moderate)', trend: '+1%', size: 120 },
];

export default function CityComparison() {
  const [selectedCity, setSelectedCity] = useState(cities[0]);

  return (
    <div className="w-full h-full relative p-6 flex flex-col items-center justify-center overflow-hidden">
      
      <div className="absolute top-6 left-6 z-20">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text-primary)] mb-2 flex items-center gap-3">
          <Globe2 className="w-8 h-8 text-[var(--color-light-blue)]" />
          Global Nodes
        </h1>
        <p className="text-[var(--color-text-secondary)]">Planetary macro-comparison</p>
      </div>

      <div className="relative w-full max-w-6xl h-[60vh] mt-12 flex items-center justify-around flex-wrap gap-8 z-10">
        
        {cities.map((city, index) => {
          const isSelected = selectedCity.id === city.id;
          
          return (
            <motion.div
              key={city.id}
              className="relative flex flex-col items-center cursor-pointer group"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              onClick={() => setSelectedCity(city)}
            >
              {/* City Planet */}
              <motion.div
                className="rounded-full relative overflow-hidden"
                style={{
                  width: city.size,
                  height: city.size,
                  background: `radial-gradient(circle at 30% 30%, ${city.color}40, ${city.color}10, #08121D)`,
                  boxShadow: isSelected 
                    ? `0 0 50px ${city.color}80, inset -20px -20px 50px rgba(0,0,0,0.8)` 
                    : `0 0 20px ${city.color}40, inset -20px -20px 50px rgba(0,0,0,0.8)`,
                  border: isSelected ? `2px solid ${city.color}` : `1px solid ${city.color}50`
                }}
                whileHover={{ scale: 1.05 }}
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, 360]
                }}
                transition={{
                  y: { duration: 4 + index, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 100 + index * 10, repeat: Infinity, ease: "linear" }
                }}
              >
                {/* Surface Texture (SVG Noise) */}
                <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJub2lzZUZpbHRlciI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjbm9pc2VGaWx0ZXIpIi8+PC9zdmc+')] " />
                
                {/* Atmosphere Glow */}
                <div className="absolute inset-0 rounded-full" style={{ boxShadow: `inset 0 0 20px ${city.color}` }} />
              </motion.div>

              {/* City Label */}
              <div className="mt-6 text-center">
                <h3 className={isSelected ? "text-[var(--color-text-primary)] font-bold text-xl" : "text-[var(--color-text-secondary)] font-medium text-lg transition-colors group-hover:text-[var(--color-text-primary)]"}>
                  {city.name}
                </h3>
                {isSelected && (
                  <motion.div 
                    layoutId="underline" 
                    className="w-12 h-1 bg-[var(--color-light-blue)] mx-auto mt-2 rounded-full shadow-[0_0_10px_rgba(44,143,255,0.8)]"
                  />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Selected City Details Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCity.id}
          className="absolute bottom-12 z-20 glass-panel p-6 w-full max-w-2xl flex items-center justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-1">{selectedCity.name} Orbital Data</h2>
            <p className="text-[var(--color-text-secondary)] text-sm">Population: {selectedCity.population} Million</p>
          </div>
          <div className="flex gap-8 text-right">
            <div>
              <div className="text-[var(--color-text-secondary)] text-xs uppercase tracking-wider mb-1">Current AQI</div>
              <div className="text-4xl font-extrabold" style={{ color: selectedCity.color }}>{selectedCity.aqi}</div>
            </div>
            <div>
              <div className="text-[var(--color-text-secondary)] text-xs uppercase tracking-wider mb-1">24h Trend</div>
              <div className="text-2xl font-bold text-[var(--color-text-primary)] mt-2">{selectedCity.trend}</div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

    </div>
  );
}

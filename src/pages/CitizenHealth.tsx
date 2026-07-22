import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Wind, AlertTriangle, ShieldCheck, Info } from 'lucide-react';

export default function CitizenHealth() {
  return (
    <div className="w-full h-full relative p-6 flex items-center justify-center overflow-hidden">
      
      <div className="absolute top-6 left-6 z-20">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text-primary)] mb-2 flex items-center gap-3">
          <Stethoscope className="w-8 h-8 text-[var(--color-primary-blue)]" />
          Biometric Impact
        </h1>
        <p className="text-[var(--color-text-secondary)]">Simulated physiological response to current AQI (164)</p>
      </div>

      <div className="relative w-full max-w-4xl h-[600px] flex items-center justify-center">
        
        {/* Abstract Body Silhouette using SVG */}
        <motion.div 
          className="relative z-10 w-[300px] h-[500px]"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <svg viewBox="0 0 200 400" className="w-full h-full drop-shadow-[0_0_30px_rgba(13,95,216,0.3)]">
            <defs>
              <linearGradient id="bodyGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--color-light-blue)" stopOpacity="0.4" />
                <stop offset="50%" stopColor="var(--color-primary-blue)" stopOpacity="0.1" />
                <stop offset="100%" stopColor="var(--color-app-bg)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Abstract head and torso */}
            <path d="M 100 20 C 130 20 130 70 100 70 C 70 70 70 20 100 20 Z" fill="url(#bodyGlow)" stroke="var(--color-light-blue)" strokeWidth="1" strokeOpacity="0.5" />
            <path d="M 100 80 C 140 80 160 120 150 200 C 140 280 120 380 100 380 C 80 380 60 280 50 200 C 40 120 60 80 100 80 Z" fill="url(#bodyGlow)" stroke="var(--color-light-blue)" strokeWidth="1" strokeOpacity="0.5" />
            
            {/* Lungs (Affected) */}
            <motion.path 
              d="M 80 130 C 95 130 95 180 80 180 C 60 180 60 130 80 130 Z" 
              fill="var(--color-aqi-very-poor)" 
              fillOpacity="0.4"
              stroke="var(--color-aqi-very-poor)"
              animate={{ fillOpacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.path 
              d="M 120 130 C 105 130 105 180 120 180 C 140 180 140 130 120 130 Z" 
              fill="var(--color-aqi-very-poor)" 
              fillOpacity="0.4"
              stroke="var(--color-aqi-very-poor)"
              animate={{ fillOpacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />

            {/* Brain (Affected) */}
            <motion.circle 
              cx="100" cy="45" r="15" 
              fill="var(--color-aqi-poor)" 
              fillOpacity="0.3"
              stroke="var(--color-aqi-poor)"
              animate={{ r: [15, 18, 15] }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Heart */}
            <motion.path 
              d="M 105 150 C 115 140 125 150 105 170 C 85 150 95 140 105 150 Z" 
              fill="var(--color-aqi-moderate)"
              fillOpacity="0.5"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              style={{ transformOrigin: '105px 155px' }}
            />
          </svg>
        </motion.div>

        {/* Floating Medical Cards */}
        <motion.div 
          className="absolute top-[20%] left-[5%] glass-panel p-4 w-64 animate-float"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-[var(--color-aqi-poor)]/20 flex items-center justify-center border border-[var(--color-aqi-poor)]/50">
              <Brain className="w-4 h-4 text-[var(--color-aqi-poor)]" />
            </div>
            <h3 className="font-bold text-[var(--color-text-primary)] text-sm">Cognitive Risk</h3>
          </div>
          <p className="text-[var(--color-text-secondary)] text-xs leading-relaxed">Elevated PM2.5 levels detected. Prolonged exposure may reduce cognitive performance by 12% in outdoor workers.</p>
        </motion.div>

        <motion.div 
          className="absolute top-[40%] right-[5%] glass-panel p-4 w-64 animate-float-slow"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-[var(--color-aqi-very-poor)]/20 flex items-center justify-center border border-[var(--color-aqi-very-poor)]/50">
              <Lungs className="w-4 h-4 text-[var(--color-aqi-very-poor)]" />
            </div>
            <h3 className="font-bold text-[var(--color-text-primary)] text-sm">Respiratory Stress</h3>
          </div>
          <p className="text-[var(--color-text-secondary)] text-xs leading-relaxed">High SO2 concentration. Asthma patients should remain indoors with HEPA filtration active.</p>
        </motion.div>

        <motion.div 
          className="absolute bottom-[20%] left-[10%] glass-panel p-4 w-56 animate-float"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-[var(--color-primary-green)]/20 flex items-center justify-center border border-[var(--color-primary-green)]/50">
              <ShieldPlus className="w-4 h-4 text-[var(--color-primary-green)]" />
            </div>
            <h3 className="font-bold text-[var(--color-text-primary)] text-sm">Recommended Action</h3>
          </div>
          <ul className="text-[var(--color-text-secondary)] text-xs space-y-2 mt-3">
            <li className="flex items-center gap-2">• Mandate N95 masks</li>
            <li className="flex items-center gap-2">• Close primary schools</li>
            <li className="flex items-center gap-2">• Activate emergency clinics</li>
          </ul>
        </motion.div>

      </div>
    </div>
  );
}

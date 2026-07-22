import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Clock } from 'lucide-react';

const forecastData = [
  { hour: 'Now', aqi: 85, color: 'var(--color-aqi-good)', size: 80 },
  { hour: '+6h', aqi: 110, color: 'var(--color-aqi-moderate)', size: 100 },
  { hour: '+12h', aqi: 145, color: 'var(--color-aqi-poor)', size: 130 },
  { hour: '+24h', aqi: 180, color: 'var(--color-aqi-very-poor)', size: 160 },
  { hour: '+48h', aqi: 120, color: 'var(--color-aqi-moderate)', size: 110 },
  { hour: '+72h', aqi: 90, color: 'var(--color-aqi-good)', size: 85 },
];

export default function AIPrediction() {
  return (
    <div className="w-full h-full relative p-6 flex flex-col items-center justify-center overflow-hidden">
      
      <div className="absolute top-6 left-6 z-20">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text-primary)] mb-2 flex items-center gap-3">
          <Activity className="w-8 h-8 text-[var(--color-light-blue)]" />
          Neural Forecasting
        </h1>
        <p className="text-[var(--color-text-secondary)]">72-Hour predictive air quality modeling</p>
      </div>

      <div className="relative w-full max-w-5xl h-96 flex items-center justify-between px-12 mt-12 z-10">
        
        {/* Timeline Path */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--color-border-color)] to-transparent -translate-y-1/2 z-0" />
        
        {forecastData.map((node, index) => (
          <motion.div 
            key={node.hour}
            className="relative z-10 flex flex-col items-center justify-center group"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.15, type: "spring", stiffness: 100 }}
          >
            {/* The Glowing Bubble */}
            <motion.div 
              className="rounded-full flex items-center justify-center relative cursor-pointer"
              style={{
                width: node.size,
                height: node.size,
                backgroundColor: `${node.color}20`,
                border: `2px solid ${node.color}50`,
                boxShadow: `0 0 30px ${node.color}40`,
                backdropFilter: 'blur(10px)'
              }}
              whileHover={{ scale: 1.1, boxShadow: `0 0 50px ${node.color}80` }}
            >
              <div className="absolute inset-0 rounded-full animate-pulse-glow" style={{ backgroundColor: `${node.color}10` }} />
              <span className="text-2xl font-bold text-[var(--color-text-primary)] z-10">{node.aqi}</span>
            </motion.div>
            
            {/* Label */}
            <div className="absolute -bottom-12 flex items-center gap-1 bg-[var(--color-app-surface)]/80 px-3 py-1 rounded-full border border-[var(--color-border-color)] text-xs text-[var(--color-text-secondary)] backdrop-blur-md">
              <Clock className="w-3 h-3" />
              {node.hour}
            </div>
            
            {/* Hover Insight */}
            <div className="absolute -top-16 opacity-0 group-hover:opacity-100 transition-opacity bg-[var(--color-card-bg)] border border-[var(--color-border-color)] p-2 rounded-xl text-xs w-32 text-center pointer-events-none shadow-xl backdrop-blur-xl">
              <span style={{ color: node.color }} className="font-bold">Confidence: 94%</span>
            </div>
          </motion.div>
        ))}
      </div>
      
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldAlert, Activity, Globe2, Wind, ChevronRight } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[var(--color-app-bg)] text-[var(--color-text-primary)] overflow-hidden relative flex flex-col">
      
      {/* Immersive Space/Atmosphere Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[var(--color-primary-blue)]/20 via-[var(--color-app-bg)] to-[var(--color-app-bg)]"></div>
        
        {/* Animated Particles (Stars/Dust) */}
        {Array.from({ length: 30 }).map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              width: Math.random() * 3 + 'px',
              height: Math.random() * 3 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDuration: (Math.random() * 3 + 2) + 's',
              opacity: Math.random() * 0.5 + 0.1
            }}
          />
        ))}

        {/* Earth Horizon Arc */}
        <div className="absolute bottom-[-50%] left-1/2 -translate-x-1/2 w-[150vw] h-[100vw] rounded-t-full border-t-[4px] border-[var(--color-primary-blue)]/30 bg-gradient-to-b from-[var(--color-app-surface)] to-[var(--color-app-bg)] shadow-[0_-50px_150px_rgba(13,95,216,0.2)]"></div>
      </div>

      <header className="container mx-auto px-6 py-8 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 flex items-center justify-center">
            <img src="/logo.png?v=3" alt="BreatheSafe AI Logo" className="w-full h-full object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement?.querySelector('svg')?.classList.remove('hidden'); }} />
            <ShieldAlert className="w-8 h-8 text-[var(--color-primary-green)] hidden" />
          </div>
          <span className="font-bold text-2xl tracking-tight text-[var(--color-text-primary)]">BreatheSafe AI</span>
        </div>
        
        <div className="flex items-center gap-6">
          <Link to="/login" className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
            Mission Control
          </Link>
          <Link to="/dashboard">
            <button className="glass-button px-6 py-2.5 text-sm font-medium flex items-center gap-2">
              Access System <ChevronRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-6 flex flex-col justify-center relative z-10">
        
        <motion.div 
          className="max-w-4xl mx-auto text-center mt-12 mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-6 leading-tight">
            Predict. <br className="md:hidden" />
            <span className="primary-gradient-text">Prevent.</span> <br className="md:hidden" />
            Protect.
          </h1>
          <p className="text-xl md:text-2xl text-[var(--color-text-secondary)] max-w-2xl mx-auto font-light leading-relaxed">
            The next generation of Urban Air Quality Intelligence. Operating at the intersection of AI, satellite telemetry, and public health.
          </p>
        </motion.div>

        {/* Feature Islands connected by glowing SVG lines */}
        <div className="relative max-w-5xl mx-auto w-full pb-32">
          
          {/* SVG Connecting Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" style={{ minHeight: '300px' }}>
            <motion.path 
              d="M 200 150 Q 500 50 800 150" 
              fill="none" 
              stroke="url(#glowGradient)" 
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--color-primary-blue)" stopOpacity="0" />
                <stop offset="50%" stopColor="var(--color-primary-green)" stopOpacity="1" />
                <stop offset="100%" stopColor="var(--color-primary-blue)" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            <motion.div 
              className="glass-panel p-8 animate-float"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="w-14 h-14 rounded-full bg-[var(--color-primary-blue)]/20 border border-[var(--color-primary-blue)]/50 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(13,95,216,0.4)]">
                <Activity className="w-6 h-6 text-[var(--color-light-blue)]" />
              </div>
              <h3 className="text-xl font-bold mb-3">AI Forecasting</h3>
              <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">72-hour hyperlocal AQI predictions using deep neural networks and real-time telemetry.</p>
            </motion.div>

            <motion.div 
              className="glass-panel p-8 animate-float-slow mt-0 md:mt-12"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="w-14 h-14 rounded-full bg-[var(--color-primary-green)]/20 border border-[var(--color-primary-green)]/50 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(24,201,100,0.4)]">
                <Globe2 className="w-6 h-6 text-[var(--color-primary-green)]" />
              </div>
              <h3 className="text-xl font-bold mb-3">Geo Intelligence</h3>
              <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">Pinpoint exact emission sources from industrial zones to traffic congestion in real-time.</p>
            </motion.div>

            <motion.div 
              className="glass-panel p-8 animate-float"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="w-14 h-14 rounded-full bg-[var(--color-aqi-moderate)]/20 border border-[var(--color-aqi-moderate)]/50 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(255,213,79,0.4)]">
                <Wind className="w-6 h-6 text-[var(--color-aqi-moderate)]" />
              </div>
              <h3 className="text-xl font-bold mb-3">Smart Enforcement</h3>
              <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">Automated regulatory alerts and mission-critical intelligence for on-ground teams.</p>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}

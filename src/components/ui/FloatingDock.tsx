import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Home, Map as MapIcon, Activity, AlertTriangle, Wind, Stethoscope, BarChart3, Settings } from 'lucide-react';
import { cn } from '../../lib/utils';

const navItems = [
  { icon: Home, label: 'Command Center', path: '/dashboard' },
  { icon: MapIcon, label: 'Live Map', path: '/map' },
  { icon: Activity, label: 'Forecast', path: '/forecast' },
  { icon: Wind, label: 'Sources', path: '/sources' },
  { icon: AlertTriangle, label: 'Enforcement', path: '/enforcement' },
  { icon: Stethoscope, label: 'Health', path: '/health' },
  { icon: BarChart3, label: 'Compare', path: '/compare' },
];

export function FloatingDock() {
  const location = useLocation();

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100]">
      <motion.div 
        className="glass-panel px-4 py-3 rounded-full flex items-center gap-2 border-[var(--color-border-color)] bg-[var(--color-app-surface)]/60"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
      >
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <Link key={item.path} to={item.path} className="relative group">
              <motion.div
                className={cn(
                  "p-3 rounded-full flex items-center justify-center transition-all duration-300",
                  isActive ? "text-white" : "text-[var(--color-text-secondary)] hover:text-[var(--color-primary-blue)]"
                )}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-5 h-5 relative z-10" />
                
                {isActive && (
                  <motion.div
                    layoutId="dock-active"
                    className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--color-primary-blue)] to-[var(--color-light-blue)] shadow-[0_0_15px_rgba(13,95,216,0.5)]"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.div>
              
              {/* Tooltip */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="bg-[var(--color-app-surface)] text-[var(--color-text-primary)] text-xs px-3 py-1.5 rounded-lg border border-[var(--color-border-color)] whitespace-nowrap shadow-xl">
                  {item.label}
                </div>
              </div>
            </Link>
          );
        })}
        
        <div className="w-px h-8 bg-[var(--color-border-color)] mx-2" />
        
        <Link to="/settings" className="relative group">
          <motion.div
            className={cn(
              "p-3 rounded-full flex items-center justify-center transition-all duration-300",
              location.pathname === '/settings' ? "text-white" : "text-[var(--color-text-secondary)] hover:text-[var(--color-primary-blue)]"
            )}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
          >
            <Settings className="w-5 h-5 relative z-10" />
            {location.pathname === '/settings' && (
              <motion.div
                layoutId="dock-active"
                className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--color-primary-blue)] to-[var(--color-light-blue)] shadow-[0_0_15px_rgba(13,95,216,0.5)]"
                initial={false}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </motion.div>
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <div className="bg-[var(--color-app-surface)] text-[var(--color-text-primary)] text-xs px-3 py-1.5 rounded-lg border border-[var(--color-border-color)] whitespace-nowrap shadow-xl">
              Settings
            </div>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}

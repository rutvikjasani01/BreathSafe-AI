import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { 
  LayoutDashboard, 
  Map, 
  TrendingUp, 
  Factory, 
  ShieldAlert, 
  HeartPulse, 
  BarChart3, 
  Building2, 
  FileText, 
  Settings 
} from 'lucide-react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Live Map', path: '/map', icon: Map },
  { name: 'AI Forecast', path: '/forecast', icon: TrendingUp },
  { name: 'Sources', path: '/sources', icon: Factory },
  { name: 'Enforcement', path: '/enforcement', icon: ShieldAlert },
  { name: 'Health Advisory', path: '/health', icon: HeartPulse },
  { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  { name: 'Compare Cities', path: '/compare', icon: Building2 },
  { name: 'Reports', path: '/reports', icon: FileText },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 h-screen hidden md:flex flex-col border-r border-[var(--color-border-color)] bg-white/60 backdrop-blur-xl relative z-20">
      <div className="h-16 flex items-center px-6 border-b border-[var(--color-border-color)]">
        <Link to="/" className="flex items-center gap-2">
          {/* Logo Placeholder */}
          <div className="w-8 h-8 flex items-center justify-center">
            <img src="/logo.png?v=3" alt="BreatheSafe AI Logo" className="w-full h-full object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement?.querySelector('svg')?.classList.remove('hidden'); }} />
            <ShieldAlert className="w-5 h-5 text-[var(--color-primary-blue)] hidden" />
          </div>
          <span className="font-bold tracking-tight text-lg primary-gradient-text">BreatheSafe AI</span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        <div className="mb-4 px-3 text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">
          Menu
        </div>
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 relative group",
                isActive 
                  ? "text-[var(--color-primary-blue)] bg-[var(--color-primary-blue)]/10" 
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-primary-blue)] hover:bg-[var(--color-border-color)]"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[var(--color-primary-blue)]/10 to-transparent border border-[var(--color-primary-blue)]/20"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon className={cn("w-5 h-5 relative z-10", isActive ? "text-[var(--color-primary-blue)]" : "")} />
              <span className="relative z-10 font-medium text-sm">{item.name}</span>
            </Link>
          );
        })}

        <div className="mt-8 mb-4 px-3 text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">
          System
        </div>
        <Link
          to="/settings"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300",
            location.pathname === '/settings'
              ? "text-[var(--color-primary-blue)] bg-[var(--color-primary-blue)]/10" 
              : "text-[var(--color-text-secondary)] hover:text-[var(--color-primary-blue)] hover:bg-[var(--color-border-color)]"
          )}
        >
          <Settings className="w-5 h-5" />
          <span className="font-medium text-sm">Settings</span>
        </Link>
      </nav>
      
      <div className="p-4 border-t border-[var(--color-border-color)]">
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-[var(--color-border-color)] border border-[var(--color-border-color)]">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[var(--color-primary-blue)] to-[var(--color-secondary-blue)] flex items-center justify-center text-xs font-bold text-white">
            AD
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-[var(--color-text-primary)]">Admin User</span>
            <span className="text-xs text-[var(--color-text-secondary)]">City Council</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

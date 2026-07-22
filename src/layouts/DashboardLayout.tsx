import React from 'react';
import { Outlet } from 'react-router-dom';
import { FloatingDock } from '../components/ui/FloatingDock';
import { ShieldAlert } from 'lucide-react';

export function DashboardLayout() {
  return (
    <div className="flex h-screen bg-[var(--color-app-bg)] text-[var(--color-text-primary)] overflow-hidden relative">
      
      {/* Immersive Animated Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-[30%] h-[30%] rounded-full bg-[var(--color-primary-blue)]/5 blur-[150px] animate-pulse-glow" />
        <div className="absolute bottom-[20%] right-[10%] w-[40%] h-[40%] rounded-full bg-[var(--color-primary-green)]/5 blur-[150px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDAsMCwwLjAyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
      </div>

      {/* Persistent Global Branding Header */}
      <header className="fixed top-0 left-0 right-0 h-20 z-50 flex items-center px-6 glass-panel border-b border-white/10 bg-[var(--color-app-bg)]/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 flex items-center justify-center bg-white rounded-lg overflow-hidden p-1 shadow-lg shadow-black/20">
            <img src="/logo.png?v=3" alt="BreatheSafe AI Logo" className="w-full h-full object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement?.querySelector('svg')?.classList.remove('hidden'); }} />
            <ShieldAlert className="w-8 h-8 text-[var(--color-primary-green)] hidden" />
          </div>
          <span className="font-bold text-2xl tracking-tight text-[var(--color-text-primary)]">BreatheSafe AI</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 overflow-y-auto overflow-x-hidden flex flex-col pt-24 pb-32 px-2 md:px-6">
        <Outlet />
      </main>
      
      {/* Futuristic Floating Navigation */}
      <FloatingDock />
    </div>
  );
}

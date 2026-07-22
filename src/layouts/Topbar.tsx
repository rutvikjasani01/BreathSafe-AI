import { Bell, Search, Globe, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/button';

export function Topbar() {
  return (
    <header className="h-16 border-b border-[var(--color-border-color)] bg-white/60 backdrop-blur-xl sticky top-0 z-20 flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-secondary)]" />
          <input 
            type="text" 
            placeholder="Search hotspots, regions, or alerts..." 
            className="w-full bg-[var(--color-border-color)] rounded-xl h-10 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-blue)]/50 focus:border-transparent transition-all placeholder:text-[var(--color-text-secondary)] text-[var(--color-text-primary)]"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-border-color)] cursor-pointer hover:bg-[var(--color-border-color)]/80 transition-colors">
          <Globe className="w-4 h-4 text-[var(--color-text-secondary)]" />
          <span className="text-sm font-medium">EN</span>
          <ChevronDown className="w-3 h-3 text-[var(--color-text-secondary)]" />
        </div>

        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-border-color)] cursor-pointer hover:bg-[var(--color-border-color)]/80 transition-colors">
          <span className="w-2 h-2 rounded-full bg-[var(--color-primary-green)] animate-pulse" />
          <span className="text-sm font-medium">Mumbai</span>
          <ChevronDown className="w-3 h-3 text-[var(--color-text-secondary)]" />
        </div>

        <Button variant="ghost" size="icon" className="relative rounded-full">
          <Bell className="w-5 h-5 text-[var(--color-text-secondary)]" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--color-danger)] border-2 border-[var(--color-dark-bg)]"></span>
        </Button>
      </div>
    </header>
  );
}

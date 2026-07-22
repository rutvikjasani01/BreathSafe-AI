import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, TrendingDown, ArrowRight } from 'lucide-react';

export default function Reports() {
  return (
    <div className="w-full h-full relative p-6 md:p-12 overflow-y-auto">
      
      <div className="max-w-6xl mx-auto">
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--color-border-color)] pb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-[var(--color-light-blue)]" />
              <span className="text-[var(--color-light-blue)] text-sm font-bold uppercase tracking-widest">Intelligence Briefing</span>
            </div>
            <h1 className="text-5xl font-serif text-[var(--color-text-primary)] tracking-tight">Q3 Air Quality <br/> Impact Analysis</h1>
          </div>
          <button className="glass-button px-6 py-3 flex items-center gap-3 text-sm font-medium self-start md:self-auto">
            <Download className="w-4 h-4" /> Download Dossier
          </button>
        </header>

        {/* Magazine Style Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          
          {/* Main Article Column */}
          <div className="md:col-span-8 space-y-12">
            
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4">Executive Summary</h2>
              <p className="text-lg text-[var(--color-text-secondary)] font-serif leading-relaxed mb-6">
                The implementation of the new AI-driven enforcement protocols has yielded unprecedented improvements in urban air quality metrics across major industrial zones. Particulate matter (PM2.5) concentrations have seen a sustained reduction, defying historical seasonal trends.
              </p>
              
              <div className="glass-panel p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <TrendingDown className="w-32 h-32 text-[var(--color-primary-green)]" />
                </div>
                <div className="text-6xl font-extrabold text-[var(--color-primary-green)] mb-2">24%</div>
                <div className="text-[var(--color-text-primary)] font-bold text-xl mb-2">Reduction in PM2.5</div>
                <div className="text-[var(--color-text-secondary)] text-sm max-w-sm">
                  Compared to Q3 of the previous year, primarily driven by immediate action on automated construction dust alerts.
                </div>
              </div>
            </motion.section>

            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-6">Source Mitigation Effectiveness</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-[var(--color-app-surface)] p-6 rounded-2xl border border-[var(--color-border-color)]">
                  <h4 className="text-[var(--color-text-secondary)] text-sm mb-1 uppercase tracking-wider">Vehicular</h4>
                  <div className="text-3xl font-bold text-[var(--color-text-primary)] mb-4">-12%</div>
                  <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                    <div className="bg-[var(--color-light-blue)] w-[60%] h-full" />
                  </div>
                </div>
                <div className="bg-[var(--color-app-surface)] p-6 rounded-2xl border border-[var(--color-border-color)]">
                  <h4 className="text-[var(--color-text-secondary)] text-sm mb-1 uppercase tracking-wider">Industrial</h4>
                  <div className="text-3xl font-bold text-[var(--color-text-primary)] mb-4">-31%</div>
                  <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                    <div className="bg-[var(--color-primary-green)] w-[85%] h-full" />
                  </div>
                </div>
              </div>
            </motion.section>

          </div>

          {/* Sidebar Column */}
          <div className="md:col-span-4 space-y-8">
            <motion.div 
              className="p-6 border-l border-[var(--color-border-color)]"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-sm font-bold text-[var(--color-text-secondary)] uppercase tracking-widest mb-6">Key Interventions</h3>
              
              <ul className="space-y-6">
                <li className="group cursor-pointer">
                  <div className="text-[var(--color-text-primary)] font-bold mb-1 group-hover:text-[var(--color-light-blue)] transition-colors">Zone 4 Factory Shutdown</div>
                  <div className="text-xs text-[var(--color-text-secondary)] mb-2">August 12th, 2026</div>
                  <div className="flex items-center gap-2 text-[var(--color-light-blue)] text-xs font-bold">
                    Read Report <ArrowRight className="w-3 h-3" />
                  </div>
                </li>
                <li className="group cursor-pointer">
                  <div className="text-[var(--color-text-primary)] font-bold mb-1 group-hover:text-[var(--color-light-blue)] transition-colors">Highway Rerouting Protocol</div>
                  <div className="text-xs text-[var(--color-text-secondary)] mb-2">September 3rd, 2026</div>
                  <div className="flex items-center gap-2 text-[var(--color-light-blue)] text-xs font-bold">
                    Read Report <ArrowRight className="w-3 h-3" />
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div 
              className="glass-panel p-6 bg-gradient-to-br from-[var(--color-primary-blue)]/20 to-transparent"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h3 className="text-[var(--color-text-primary)] font-bold mb-2">AI Forecast Q4</h3>
              <p className="text-sm text-[var(--color-text-secondary)] mb-4">Predictive models indicate a severe risk of temperature inversion in November.</p>
              <button className="w-full bg-[var(--color-primary-blue)] hover:bg-[var(--color-light-blue)] text-[var(--color-text-primary)] text-sm font-bold py-2 rounded-xl transition-colors">
                View Predictive Models
              </button>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}

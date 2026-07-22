import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Map, Cpu, Zap, Activity, Save, Loader2 } from 'lucide-react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [profile, setProfile] = useState({ designation: '', sector: '', email: '' });
  const [system, setSystem] = useState({ 
    alertThresholds: { moderate: 50, poor: 100, severe: 150 }, 
    telemetryRate: 5, 
    twoFactorAuth: false 
  });

  useEffect(() => {
    fetch('http://localhost:3000/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data.profile) setProfile(data.profile);
        if (data.system) setSystem(data.system);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load settings:', err);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch('http://localhost:3000/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile, system })
      });
      // Optionally show a success toast here
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
    setSaving(false);
  };

  const tabs = [
    { id: 'profile', label: 'Operative Profile', icon: User },
    { id: 'alerts', label: 'Alert Matrix', icon: Bell },
    { id: 'telemetry', label: 'Telemetry Config', icon: Map },
    { id: 'security', label: 'Security Protocols', icon: Shield },
  ];

  if (loading) {
    return <div className="w-full h-full flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary-blue)]" /></div>;
  }

  return (
    <div className="w-full h-full relative p-6 md:p-12 overflow-y-auto">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <Cpu className="w-8 h-8 text-[var(--color-primary-blue)]" />
            <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text-primary)]">System Configuration</h1>
          </div>
          <p className="text-[var(--color-text-secondary)]">Manage operative profile and platform parameters.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Settings Sidebar */}
          <div className="md:col-span-3 space-y-2 relative z-10">
            {tabs.map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === tab.id ? 'bg-[var(--color-primary-blue)]/20 text-[var(--color-text-primary)] border border-[var(--color-primary-blue)]/50 shadow-[0_0_15px_rgba(13,95,216,0.2)]' : 'text-[var(--color-text-secondary)] hover:bg-white/5 hover:text-[var(--color-text-primary)] border border-transparent'}`}
              >
                <tab.icon className="w-4 h-4" /> {tab.label}
              </button>
            ))}
          </div>

          {/* Settings Content */}
          <div className="md:col-span-9 space-y-8 relative z-10">
            <motion.div 
              key={activeTab}
              className="glass-panel p-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              
              {activeTab === 'profile' && (
                <>
                  <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-[var(--color-primary-green)]" />
                    Operative Identity
                  </h2>
                  <div className="flex items-center gap-6 mb-8">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[var(--color-primary-blue)] to-[var(--color-app-surface)] p-1 shadow-[0_0_20px_rgba(13,95,216,0.3)]">
                      <div className="w-full h-full rounded-full bg-[var(--color-app-surface)] border-2 border-[var(--color-primary-blue)]/50 flex items-center justify-center text-3xl font-bold text-[var(--color-text-primary)]">
                        {profile.designation.substring(0, 2).toUpperCase()}
                      </div>
                    </div>
                    <div>
                      <button className="glass-button px-4 py-2 text-sm">Initiate Biometric Scan</button>
                      <p className="text-xs text-[var(--color-text-secondary)] mt-2">Requires Level 4 Clearance</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs text-[var(--color-text-secondary)] uppercase tracking-wider font-bold">Designation</label>
                      <input type="text" value={profile.designation} onChange={e => setProfile({...profile, designation: e.target.value})} className="w-full bg-[var(--color-app-surface)] border border-[var(--color-border-color)] rounded-xl h-12 px-4 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary-blue)] transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs text-[var(--color-text-secondary)] uppercase tracking-wider font-bold">Sector Assignment</label>
                      <input type="text" value={profile.sector} onChange={e => setProfile({...profile, sector: e.target.value})} className="w-full bg-[var(--color-app-surface)] border border-[var(--color-border-color)] rounded-xl h-12 px-4 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary-blue)] transition-colors" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs text-[var(--color-text-secondary)] uppercase tracking-wider font-bold">Comms Channel</label>
                      <input type="email" value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} className="w-full bg-[var(--color-app-surface)] border border-[var(--color-border-color)] rounded-xl h-12 px-4 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary-blue)] transition-colors" />
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'alerts' && (
                <>
                  <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6 flex items-center gap-2">
                    <Bell className="w-5 h-5 text-[var(--color-primary-green)]" />
                    Alert Matrix Thresholds
                  </h2>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs text-[var(--color-aqi-poor)] uppercase tracking-wider font-bold">Moderate AQI Threshold</label>
                      <input type="number" value={system.alertThresholds.moderate} onChange={e => setSystem({...system, alertThresholds: {...system.alertThresholds, moderate: parseInt(e.target.value)}})} className="w-full bg-[var(--color-app-surface)] border border-[var(--color-border-color)] rounded-xl h-12 px-4 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary-blue)] transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs text-[var(--color-aqi-very-poor)] uppercase tracking-wider font-bold">Poor AQI Threshold</label>
                      <input type="number" value={system.alertThresholds.poor} onChange={e => setSystem({...system, alertThresholds: {...system.alertThresholds, poor: parseInt(e.target.value)}})} className="w-full bg-[var(--color-app-surface)] border border-[var(--color-border-color)] rounded-xl h-12 px-4 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary-blue)] transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs text-[var(--color-aqi-severe)] uppercase tracking-wider font-bold">Severe AQI Threshold</label>
                      <input type="number" value={system.alertThresholds.severe} onChange={e => setSystem({...system, alertThresholds: {...system.alertThresholds, severe: parseInt(e.target.value)}})} className="w-full bg-[var(--color-app-surface)] border border-[var(--color-border-color)] rounded-xl h-12 px-4 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary-blue)] transition-colors" />
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'telemetry' && (
                <>
                  <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6 flex items-center gap-2">
                    <Map className="w-5 h-5 text-[var(--color-primary-green)]" />
                    Telemetry Config
                  </h2>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs text-[var(--color-text-secondary)] uppercase tracking-wider font-bold">Polling Interval (Minutes)</label>
                      <input type="number" value={system.telemetryRate} onChange={e => setSystem({...system, telemetryRate: parseInt(e.target.value)})} className="w-full bg-[var(--color-app-surface)] border border-[var(--color-border-color)] rounded-xl h-12 px-4 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary-blue)] transition-colors" />
                      <p className="text-xs text-[var(--color-text-secondary)] mt-1">Adjusts the frequency of data retrieval from external sensors.</p>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'security' && (
                <>
                  <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-[var(--color-primary-green)]" />
                    Security Protocols
                  </h2>
                  <div className="space-y-6">
                    <label className="flex items-center gap-4 cursor-pointer p-4 border border-[var(--color-border-color)] rounded-xl hover:bg-white/5 transition-colors">
                      <input 
                        type="checkbox" 
                        checked={system.twoFactorAuth} 
                        onChange={e => setSystem({...system, twoFactorAuth: e.target.checked})}
                        className="w-5 h-5 accent-[var(--color-primary-blue)] rounded bg-[var(--color-app-surface)]" 
                      />
                      <div>
                        <div className="font-bold text-[var(--color-text-primary)]">Enforce 2-Factor Authentication</div>
                        <div className="text-xs text-[var(--color-text-secondary)]">Requires biometric or hardware token for console access.</div>
                      </div>
                    </label>
                  </div>
                </>
              )}

              <div className="mt-8 pt-6 border-t border-[var(--color-border-color)] flex items-center justify-between">
                <div className="flex items-center gap-2 text-[var(--color-text-secondary)] text-sm">
                  <Zap className="w-4 h-4 text-[var(--color-warning)]" /> Ensure changes comply with Directive 4.
                </div>
                <button 
                  onClick={handleSave}
                  disabled={saving}
                  className="bg-[var(--color-primary-blue)] hover:bg-[var(--color-light-blue)] text-[var(--color-text-primary)] px-6 py-2.5 rounded-xl font-bold transition-colors shadow-[0_0_15px_rgba(13,95,216,0.4)] flex items-center gap-2 disabled:opacity-50"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Commit Changes
                </button>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}

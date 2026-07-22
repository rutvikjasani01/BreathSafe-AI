import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Fingerprint, ScanFace } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        localStorage.setItem('token', data.token);
        navigate('/dashboard');
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('Connection to server failed');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-app-bg)] text-[var(--color-text-primary)] overflow-hidden relative flex flex-col items-center justify-center">
      
      {/* Immersive Space/Atmosphere Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[var(--color-primary-blue)]/10 via-[var(--color-app-bg)] to-[var(--color-app-bg)]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-primary-blue)]/5 rounded-full blur-[100px] animate-pulse-glow" />
      </div>

      <motion.div 
        className="relative z-10 glass-panel p-10 w-full max-w-md flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Link to="/" className="flex items-center gap-2 mb-10 group">
          <div className="w-12 h-12 flex items-center justify-center relative">
            <div className="absolute inset-0 rounded-full bg-[var(--color-primary-blue)]/20 blur-md group-hover:bg-[var(--color-primary-blue)]/40 transition-colors" />
            <img src="/logo.png?v=3" alt="BreatheSafe AI Logo" className="w-full h-full object-contain relative z-10" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement?.querySelector('svg')?.classList.remove('hidden'); }} />
            <ShieldAlert className="w-8 h-8 text-[var(--color-primary-blue)] relative z-10 hidden" />
          </div>
          <span className="font-bold text-2xl tracking-tight primary-gradient-text">BreatheSafe AI</span>
        </Link>

        <h2 className="text-xl font-medium text-center mb-8">Central Command Authentication</h2>

        <form onSubmit={handleLogin} className="w-full space-y-6">
          {error && <div className="text-[var(--color-aqi-severe)] text-center text-sm mb-4">{error}</div>}
          <div className="space-y-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Operative ID (Email)" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[var(--color-app-surface)]/50 border border-[var(--color-border-color)] rounded-xl h-12 px-4 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary-blue)] transition-colors text-center font-mono tracking-widest placeholder:tracking-normal placeholder:text-[var(--color-text-secondary)]"
              />
            </div>
            <div className="relative">
              <input 
                type="password" 
                placeholder="Passcode" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[var(--color-app-surface)]/50 border border-[var(--color-border-color)] rounded-xl h-12 px-4 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary-blue)] transition-colors text-center font-mono tracking-widest placeholder:tracking-normal placeholder:text-[var(--color-text-secondary)]"
              />
            </div>
          </div>

          <div className="flex gap-4">
            <button type="button" className="flex-1 glass-button h-12 flex items-center justify-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
              <ScanFace className="w-5 h-5" /> Face ID
            </button>
            <button type="button" className="flex-1 glass-button h-12 flex items-center justify-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
              <Fingerprint className="w-5 h-5" /> Bio-Scan
            </button>
          </div>

          <button type="submit" className="w-full h-12 bg-gradient-to-r from-[var(--color-primary-blue)] to-[var(--color-light-blue)] hover:to-[var(--color-primary-blue)] text-[var(--color-text-primary)] font-bold rounded-xl shadow-[0_0_20px_rgba(13,95,216,0.4)] transition-all active:scale-95 uppercase tracking-widest text-sm">
            Initialize
          </button>
        </form>
      </motion.div>

    </div>
  );
}

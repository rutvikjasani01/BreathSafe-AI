import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from './layouts/DashboardLayout';

// Placeholder imports for pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import LiveMap from './pages/LiveMap';
import Forecast from './pages/Forecast';
import Sources from './pages/Sources';
import Enforcement from './pages/Enforcement';
import HealthAdvisory from './pages/HealthAdvisory';
import Analytics from './pages/Analytics';
import CompareCities from './pages/CompareCities';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/map" element={<LiveMap />} />
          <Route path="/forecast" element={<Forecast />} />
          <Route path="/sources" element={<Sources />} />
          <Route path="/enforcement" element={<Enforcement />} />
          <Route path="/health" element={<HealthAdvisory />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/compare" element={<CompareCities />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

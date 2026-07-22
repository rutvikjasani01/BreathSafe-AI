import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { HeartPulse, Activity, Home, Wind, AlertCircle, Phone } from 'lucide-react';
import { MOCK_AQI_DATA, HEALTH_ADVISORY } from '../lib/mockData';

export default function HealthAdvisory() {
  const { current } = MOCK_AQI_DATA;
  const { riskLevel, message, recommendations } = HEALTH_ADVISORY;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-warning)] flex items-center gap-2">
            <HeartPulse className="w-8 h-8" />
            Citizen Health Advisory
          </h1>
          <p className="text-[var(--color-text-secondary)] mt-1">Personalized health recommendations based on hyperlocal air quality.</p>
        </div>
        <Button className="bg-[var(--color-primary-blue)]">Broadcast Alert (SMS/App)</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div className="lg:col-span-2 space-y-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Card className="border-[var(--color-warning)] bg-gradient-to-r from-[var(--color-warning)]/10 to-transparent">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-[var(--color-warning)] flex items-center justify-center text-black font-bold text-2xl shadow-[0_0_20px_var(--color-warning)]">
                  {current.aqi}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">Current Risk: {riskLevel}</h2>
                  <p className="text-[var(--color-text-secondary)]">Primary Pollutant: PM2.5</p>
                </div>
              </div>
              <p className="text-lg leading-relaxed mb-6">{message}</p>
              
              <h3 className="font-semibold mb-4 text-[var(--color-text-secondary)] uppercase tracking-wide text-sm">Actionable Recommendations</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {recommendations.map((rec, i) => (
                  <div key={i} className="bg-black/40 border border-white/10 rounded-xl p-4 flex flex-col items-center text-center gap-3">
                    {rec.icon === 'activity' && <Activity className="w-6 h-6 text-[var(--color-warning)]" />}
                    {rec.icon === 'home' && <Home className="w-6 h-6 text-[var(--color-primary-blue)]" />}
                    {rec.icon === 'wind' && <Wind className="w-6 h-6 text-[var(--color-primary-green)]" />}
                    <span className="text-sm">{rec.text}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Regional Language Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                  <Badge className="mb-2">Hindi</Badge>
                  <p className="text-sm text-gray-300 font-sans">वायु गुणवत्ता स्वीकार्य है। हालांकि, संवेदनशील लोगों के लिए जोखिम हो सकता है। कृपया भारी व्यायाम से बचें।</p>
                </div>
                <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                  <Badge className="mb-2">Marathi</Badge>
                  <p className="text-sm text-gray-300 font-sans">हवेची गुणवत्ता स्वीकार्य आहे. तथापि, संवेदनशील लोकांसाठी धोका असू शकतो. कृपया जड व्यायाम टाळा.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Vulnerable Demographics Protection</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold mb-3 flex items-center gap-2"><AlertCircle className="w-4 h-4 text-[var(--color-warning)]"/> Nearby Sensitive Locations</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                    <div>
                      <div className="font-medium text-sm">City Hospital</div>
                      <div className="text-xs text-[var(--color-text-secondary)]">2.4 km away • AQI 142</div>
                    </div>
                    <Button size="icon" variant="outline" className="h-8 w-8 rounded-full"><Phone className="w-3 h-3"/></Button>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                    <div>
                      <div className="font-medium text-sm">Sunrise Primary School</div>
                      <div className="text-xs text-[var(--color-text-secondary)]">1.2 km away • AQI 155</div>
                    </div>
                    <Button size="icon" variant="outline" className="h-8 w-8 rounded-full"><Phone className="w-3 h-3"/></Button>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6">
                <h3 className="text-sm font-semibold mb-3">AI Suggestions</h3>
                <ul className="space-y-2 text-sm text-[var(--color-text-secondary)] list-disc pl-4">
                  <li>Recommend outdoor recess cancellation for Sunrise Primary School.</li>
                  <li>Alert City Hospital to potential increase in asthma-related admissions over next 48 hours.</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

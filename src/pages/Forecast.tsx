import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { 
  Brain, 
  CalendarClock,
  CloudRain,
  Car,
  Wind,
  Loader2
} from 'lucide-react';
import { 
  ComposedChart, 
  Line, 
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

export default function Forecast() {
  const [predictionData, setPredictionData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3000/api/aqi/forecast')
      .then(r => r.json())
      .then(data => {
        // Data format mapping if needed
        const mappedData = data.map((d: any) => ({
          day: d.time,
          aqi: d.aqi,
          confidence: Math.floor(Math.random() * (98 - 70 + 1)) + 70 // Mock confidence since backend just sends AQI
        }));
        setPredictionData(mappedData);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load forecast:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="w-full flex-1 flex items-center justify-center min-h-[600px]"><Loader2 className="w-8 h-8 animate-spin text-[var(--color-primary-blue)]" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Brain className="w-8 h-8 text-[var(--color-primary-blue)]" />
            AI Prediction Engine
          </h1>
          <p className="text-[var(--color-text-secondary)] mt-1">Machine learning powered 7-day air quality forecasting.</p>
        </div>
        <Badge variant="outline" className="px-3 py-1 bg-white/5 backdrop-blur-md">
          Model Accuracy: 94.2%
        </Badge>
      </div>

      {/* Forecast Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Card className="bg-gradient-to-br from-black/60 to-[var(--color-primary-blue)]/10 border-[var(--color-primary-blue)]/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-[var(--color-text-secondary)] flex items-center justify-between">
                24 Hours
                <CalendarClock className="w-4 h-4 text-[var(--color-primary-blue)]" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-[var(--color-text-primary)] mb-1">145 <span className="text-lg font-normal text-[var(--color-text-secondary)]">AQI</span></div>
              <p className="text-xs text-[var(--color-warning)] font-medium mb-4">Poor Quality Expected</p>
              <div className="w-full bg-white/10 rounded-full h-1.5 mb-1">
                <div className="bg-[var(--color-primary-blue)] h-1.5 rounded-full" style={{ width: '95%' }}></div>
              </div>
              <p className="text-xs text-right text-[var(--color-text-secondary)]">95% Confidence</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
          <Card className="bg-gradient-to-br from-black/60 to-[var(--color-warning)]/10 border-[var(--color-warning)]/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-[var(--color-text-secondary)] flex items-center justify-between">
                48 Hours
                <CalendarClock className="w-4 h-4 text-[var(--color-warning)]" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-[var(--color-text-primary)] mb-1">180 <span className="text-lg font-normal text-[var(--color-text-secondary)]">AQI</span></div>
              <p className="text-xs text-[var(--color-danger)] font-medium mb-4">Severe Quality Expected</p>
              <div className="w-full bg-white/10 rounded-full h-1.5 mb-1">
                <div className="bg-[var(--color-warning)] h-1.5 rounded-full" style={{ width: '88%' }}></div>
              </div>
              <p className="text-xs text-right text-[var(--color-text-secondary)]">88% Confidence</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
          <Card className="bg-gradient-to-br from-black/60 to-[var(--color-primary-green)]/10 border-[var(--color-primary-green)]/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-[var(--color-text-secondary)] flex items-center justify-between">
                72 Hours
                <CalendarClock className="w-4 h-4 text-[var(--color-primary-green)]" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-[var(--color-text-primary)] mb-1">110 <span className="text-lg font-normal text-[var(--color-text-secondary)]">AQI</span></div>
              <p className="text-xs text-[var(--color-warning)] font-medium mb-4">Moderate Quality Expected</p>
              <div className="w-full bg-white/10 rounded-full h-1.5 mb-1">
                <div className="bg-[var(--color-primary-green)] h-1.5 rounded-full" style={{ width: '82%' }}></div>
              </div>
              <p className="text-xs text-right text-[var(--color-text-secondary)]">82% Confidence</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div className="lg:col-span-2" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>7-Day Forecast & Confidence Interval</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={predictionData} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                    <XAxis dataKey="day" stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'var(--color-card-bg)', borderColor: 'var(--color-border-color)', borderRadius: '12px' }}
                      itemStyle={{ color: 'white' }}
                    />
                    <Bar dataKey="confidence" barSize={20} fill="var(--color-primary-blue)" opacity={0.3} radius={[4, 4, 0, 0]} />
                    <Line type="monotone" dataKey="aqi" stroke="var(--color-primary-blue)" strokeWidth={3} dot={{ r: 4, fill: 'var(--color-dark-bg)', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Prediction Factors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm flex items-center gap-2"><CloudRain className="w-4 h-4 text-[var(--color-primary-blue)]" /> Weather Influence</span>
                    <span className="text-xs text-[var(--color-text-secondary)]">High Impact</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-[var(--color-primary-blue)] h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-2">Upcoming cold front expected to trap pollutants.</p>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm flex items-center gap-2"><Car className="w-4 h-4 text-[var(--color-warning)]" /> Traffic Volume</span>
                    <span className="text-xs text-[var(--color-text-secondary)]">Medium Impact</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-[var(--color-warning)] h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-2">Holiday weekend expected to increase inter-city travel.</p>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm flex items-center gap-2"><Wind className="w-4 h-4 text-[var(--color-primary-green)]" /> Wind Stagnation</span>
                    <span className="text-xs text-[var(--color-text-secondary)]">Critical</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-[var(--color-danger)] h-2 rounded-full animate-pulse" style={{ width: '92%' }}></div>
                  </div>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-2">Wind speeds dropping below 2km/h on Wednesday.</p>
                </div>

                <Button className="w-full mt-4" variant="outline">View Detailed Model</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

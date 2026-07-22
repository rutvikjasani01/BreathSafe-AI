import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { MOCK_AQI_DATA } from '../lib/mockData';
import { Factory, Eye, ShieldAlert } from 'lucide-react';

export default function Sources() {
  const { sources } = MOCK_AQI_DATA;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Source Attribution</h1>
          <p className="text-[var(--color-text-secondary)] mt-1">Real-time identification of pollution emission sources.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
          <Card className="h-[450px]">
            <CardHeader>
              <CardTitle>City-Wide Emission Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sources}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={130}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {sources.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--color-card-bg)', borderColor: 'var(--color-border-color)', borderRadius: '12px' }}
                    itemStyle={{ color: 'white' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
          <Card className="h-[450px] flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>AI Evidence Panel</CardTitle>
              <ShieldAlert className="w-5 h-5 text-[var(--color-primary-blue)]" />
            </CardHeader>
            <CardContent className="flex-1 overflow-auto space-y-6">
              <div className="relative rounded-xl overflow-hidden border border-[var(--color-border-color)]">
                {/* Mock Satellite Image */}
                <div className="h-40 bg-gradient-to-br from-gray-800 to-black relative">
                   <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center mix-blend-luminosity"></div>
                   <div className="absolute top-1/2 left-1/2 w-16 h-16 border-2 border-[var(--color-danger)] rounded-full -translate-x-1/2 -translate-y-1/2 flex items-center justify-center animate-pulse">
                     <div className="w-2 h-2 bg-[var(--color-danger)] rounded-full"></div>
                   </div>
                   <div className="absolute bottom-2 left-2 bg-black/70 px-2 py-1 rounded text-xs backdrop-blur-sm">
                     Lat: 19.0860, Lng: 72.8977
                   </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-lg mb-2">Industrial Park West <span className="text-[var(--color-danger)] text-sm font-normal ml-2">Anomalous Emissions detected</span></h3>
                <p className="text-sm text-[var(--color-text-secondary)] mb-4">Satellite imagery and ground sensors correlate a 300% spike in SO2 emissions originating from Sector 4 over the last 2 hours. Confidence score: 98%.</p>
                <div className="flex gap-3">
                  <Button size="sm" variant="outline" className="gap-2"><Eye className="w-4 h-4"/> View Raw Data</Button>
                  <Button size="sm" className="bg-[var(--color-danger)] hover:bg-[var(--color-danger)]/80 text-[var(--color-text-primary)] gap-2 border-0">Trigger Enforcement</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { CITY_COMPARISON } from '../lib/mockData';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

export default function CompareCities() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">City Comparison</h1>
        <p className="text-[var(--color-text-secondary)] mt-1">Benchmarking air quality metrics across major urban centers.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Current AQI Rankings</CardTitle>
        </CardHeader>
        <CardContent className="h-[500px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={CITY_COMPARISON} layout="vertical" margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" horizontal={true} vertical={false} />
              <XAxis type="number" stroke="var(--color-text-secondary)" />
              <YAxis dataKey="city" type="category" stroke="var(--color-text-secondary)" width={100} />
              <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: 'var(--color-card-bg)', borderColor: 'var(--color-border-color)', borderRadius: '12px' }} />
              <Bar dataKey="aqi" radius={[0, 4, 4, 0]} barSize={32}>
                {CITY_COMPARISON.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.aqi > 200 ? 'var(--color-danger)' : entry.aqi > 100 ? 'var(--color-warning)' : 'var(--color-primary-green)'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  Legend
} from 'recharts';

const monthlyData = [
  { month: 'Jan', pm25: 120, pm10: 180 },
  { month: 'Feb', pm25: 110, pm10: 160 },
  { month: 'Mar', pm25: 85, pm10: 130 },
  { month: 'Apr', pm25: 60, pm10: 95 },
  { month: 'May', pm25: 55, pm10: 85 },
  { month: 'Jun', pm25: 45, pm10: 70 },
];

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Analytics & Trends</h1>
        <p className="text-[var(--color-text-secondary)] mt-1">Deep dive into historical air quality data and seasonal patterns.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Pollutant Averages</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--color-text-secondary)" tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-text-secondary)" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--color-card-bg)', borderColor: 'var(--color-border-color)', borderRadius: '12px' }} />
                <Legend iconType="circle" />
                <Bar dataKey="pm25" name="PM 2.5" fill="var(--color-primary-blue)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pm10" name="PM 10" fill="var(--color-primary-green)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Year-over-Year Comparison (AQI)</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--color-text-secondary)" tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-text-secondary)" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--color-card-bg)', borderColor: 'var(--color-border-color)', borderRadius: '12px' }} />
                <Legend iconType="circle" />
                <Line type="monotone" dataKey="pm25" name="2025" stroke="var(--color-warning)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="pm10" name="2026" stroke="var(--color-secondary-blue)" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

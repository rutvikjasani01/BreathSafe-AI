export const MOCK_AQI_DATA = {
  current: {
    aqi: 68,
    status: 'Moderate',
    pm25: 22.4,
    pm10: 45.1,
    no2: 12.3,
    so2: 4.1,
    o3: 15.2,
    co: 0.5,
    temp: 24,
    humidity: 45,
    wind: 12.5,
  },
  forecast24h: [
    { time: '00:00', aqi: 45 },
    { time: '04:00', aqi: 52 },
    { time: '08:00', aqi: 85 },
    { time: '12:00', aqi: 92 },
    { time: '16:00', aqi: 78 },
    { time: '20:00', aqi: 65 },
  ],
  sources: [
    { name: 'Vehicle Emissions', value: 45, color: '#0D5FD8' },
    { name: 'Industrial', value: 25, color: '#FF8C42' },
    { name: 'Construction', value: 15, color: '#F5B301' },
    { name: 'Natural Dust', value: 10, color: '#B5C2D1' },
    { name: 'Waste Burning', value: 5, color: '#FF5B5B' },
  ],
  hotspots: [
    { id: 1, name: 'Downtown Core', aqi: 145, trend: 'up', coords: [19.0760, 72.8777] },
    { id: 2, name: 'Industrial Park West', aqi: 182, trend: 'up', coords: [19.0860, 72.8977] },
    { id: 3, name: 'Highway 401 Junction', aqi: 112, trend: 'down', coords: [19.0560, 72.8677] },
  ]
};

export const CITY_COMPARISON = [
  { city: 'Mumbai', aqi: 120, pm25: 45 },
  { city: 'Delhi', aqi: 280, pm25: 110 },
  { city: 'Bengaluru', aqi: 65, pm25: 22 },
  { city: 'Chennai', aqi: 85, pm25: 35 },
  { city: 'Ahmedabad', aqi: 145, pm25: 55 },
  { city: 'Kolkata', aqi: 190, pm25: 85 },
];

export const HEALTH_ADVISORY = {
  riskLevel: 'Moderate',
  message: 'Air quality is acceptable. However, there may be a risk for some people, particularly those who are unusually sensitive to air pollution.',
  recommendations: [
    { icon: 'activity', text: 'Unusually sensitive individuals should consider limiting prolonged outdoor exertion.' },
    { icon: 'home', text: 'Keep windows closed during peak traffic hours.' },
    { icon: 'wind', text: 'Run air purifiers if available indoors.' }
  ]
}

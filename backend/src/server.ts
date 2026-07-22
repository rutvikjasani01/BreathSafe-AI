import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const port = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'development_secret';

app.use(cors());
app.use(express.json());

// --- Authentication Middleware ---
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (token == null) return res.status(401).json({ error: 'Unauthorized' });
  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.status(403).json({ error: 'Forbidden' });
    req.user = user;
    next();
  });
};

// --- AUTH API ---
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    // For development/mock purposes, if user not found, we create a default admin
    if (!user) {
      if (email === 'admin@smartcity.gov' && password === 'admin123') {
        const hashedPassword = await bcrypt.hash('admin123', 10);
        const newUser = await prisma.user.create({
          data: { email: 'admin@smartcity.gov', password: hashedPassword, name: 'Admin', designation: 'Cmdr. Administrator', sector: 'Alpha Centauri' }
        });
        const token = jwt.sign({ id: newUser.id, email: newUser.email }, JWT_SECRET, { expiresIn: '24h' });
        return res.json({ token, user: { id: newUser.id, email: newUser.email, name: newUser.name } });
      }
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// --- AQI API ---
app.get('/api/aqi/current', async (req, res) => {
  try {
    // 1. Check if external API key is configured
    const apiKey = process.env.AQI_API_KEY;
    
    // In a real production scenario, we'd fetch from WAQI here using standard `fetch`:
    // const response = await fetch(`https://api.waqi.info/feed/here/?token=${apiKey}`);
    // const data = await response.json();
    
    // For now, if no real API key is set or fetch fails, fallback to the latest DB record or a mock
    const latestRecord = await prisma.aQIRecord.findFirst({
      orderBy: { timestamp: 'desc' }
    });

    if (latestRecord) {
      return res.json({
        aqi: latestRecord.aqi,
        status: latestRecord.aqi < 50 ? 'Good' : latestRecord.aqi < 100 ? 'Moderate' : 'Poor',
        pm25: latestRecord.pm25,
        pm10: 45.1,
        no2: 12.3,
        so2: 4.1,
        o3: 15.2,
        co: 0.5,
        temp: latestRecord.temp,
        humidity: latestRecord.humidity,
        wind: 12.5,
      });
    }

    // Default fallback if DB is empty
    res.json({
      aqi: 42,
      status: 'Good',
      pm25: 12.4,
      pm10: 25.1,
      no2: 8.3,
      so2: 2.1,
      o3: 25.2,
      co: 0.2,
      temp: 24,
      humidity: 45,
      wind: 12.5,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch current AQI' });
  }
});

app.get('/api/aqi/hotspots', async (req, res) => {
  try {
    const hotspots = await prisma.hotspot.findMany({
      where: { isActive: true },
      orderBy: { aqi: 'desc' }
    });
    
    // Format coordinates for frontend [lat, lng]
    const formattedHotspots = hotspots.map(h => ({
      id: h.id,
      name: h.name,
      aqi: h.aqi,
      trend: h.aqi > 100 ? 'up' : 'down',
      coords: [h.lat, h.lng]
    }));
    
    // If empty DB, return some defaults so UI doesn't break
    if (formattedHotspots.length === 0) {
      return res.json([
        { id: 1, name: 'Downtown Core', aqi: 145, trend: 'up', coords: [19.0760, 72.8777] },
        { id: 2, name: 'Industrial Park', aqi: 182, trend: 'up', coords: [19.0860, 72.8977] }
      ]);
    }
    
    res.json(formattedHotspots);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch hotspots' });
  }
});

app.get('/api/aqi/forecast', async (req, res) => {
  try {
    const records = await prisma.aQIRecord.findMany({
      take: 24,
      orderBy: { timestamp: 'desc' }
    });
    
    if (records.length > 0) {
      const forecast = records.map(r => ({
        time: `${r.timestamp.getHours()}:00`,
        aqi: r.aqi
      })).reverse();
      return res.json(forecast);
    }
    
    // Default fallback
    res.json([
      { time: '00:00', aqi: 45 }, { time: '04:00', aqi: 52 },
      { time: '08:00', aqi: 85 }, { time: '12:00', aqi: 92 },
      { time: '16:00', aqi: 78 }, { time: '20:00', aqi: 65 }
    ]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch forecast' });
  }
});

app.get('/api/health', async (req, res) => {
  try {
    const latestRecord = await prisma.aQIRecord.findFirst({ orderBy: { timestamp: 'desc' } });
    const aqi = latestRecord ? latestRecord.aqi : 42;
    
    let riskLevel = 'Good';
    let message = 'Air quality is satisfactory, and air pollution poses little or no risk.';
    
    if (aqi > 100) {
      riskLevel = 'Unhealthy';
      message = 'Some members of the general public may experience health effects; members of sensitive groups may experience more serious health effects.';
    } else if (aqi > 50) {
      riskLevel = 'Moderate';
      message = 'Air quality is acceptable. However, there may be a risk for some people, particularly those who are unusually sensitive to air pollution.';
    }

    res.json({
      riskLevel,
      message,
      recommendations: [
        { icon: 'activity', text: 'Unusually sensitive individuals should consider limiting prolonged outdoor exertion.' },
        { icon: 'home', text: 'Keep windows closed during peak traffic hours.' },
        { icon: 'wind', text: 'Run air purifiers if available indoors.' }
      ]
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch health advisory' });
  }
});

app.get('/api/sources', async (req, res) => {
  try {
    const sources = await prisma.pollutionSource.findMany();
    if (sources.length > 0) {
      const colors = ['#0D5FD8', '#FF8C42', '#F5B301', '#B5C2D1', '#FF5B5B'];
      return res.json(sources.map((s, i) => ({
        name: s.name,
        value: s.impactLevel === 'High' ? 45 : s.impactLevel === 'Medium' ? 25 : 15,
        color: colors[i % colors.length]
      })));
    }
    
    // Fallback
    res.json([
      { name: 'Vehicle Emissions', value: 45, color: '#0D5FD8' },
      { name: 'Industrial', value: 25, color: '#FF8C42' },
      { name: 'Construction', value: 15, color: '#F5B301' },
      { name: 'Natural Dust', value: 10, color: '#B5C2D1' },
      { name: 'Waste Burning', value: 5, color: '#FF5B5B' },
    ]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch sources' });
  }
});

// --- SETTINGS API ---
app.get('/api/settings', async (req, res) => {
  try {
    const config = await prisma.systemConfig.findFirst() || await prisma.systemConfig.create({ data: {} });
    const user = await prisma.user.findFirst({ where: { email: 'admin@smartcity.gov' } });
    
    res.json({
      profile: user ? { designation: user.designation, sector: user.sector, email: user.email } : {},
      system: {
        alertThresholds: JSON.parse(config.alertThresholds),
        telemetryRate: config.telemetryRate,
        twoFactorAuth: config.twoFactorAuth,
        mapTheme: config.mapTheme,
        defaultLat: config.defaultLat,
        defaultLng: config.defaultLng
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

app.post('/api/settings', async (req, res) => {
  try {
    const { profile, system } = req.body;
    
    if (system) {
      const config = await prisma.systemConfig.findFirst();
      if (config) {
        await prisma.systemConfig.update({
          where: { id: config.id },
          data: {
            alertThresholds: system.alertThresholds ? JSON.stringify(system.alertThresholds) : config.alertThresholds,
            telemetryRate: system.telemetryRate ?? config.telemetryRate,
            twoFactorAuth: system.twoFactorAuth ?? config.twoFactorAuth,
            mapTheme: system.mapTheme ?? config.mapTheme,
            defaultLat: system.defaultLat ?? config.defaultLat,
            defaultLng: system.defaultLng ?? config.defaultLng
          }
        });
      }
    }

    if (profile) {
      const user = await prisma.user.findFirst({ where: { email: 'admin@smartcity.gov' } });
      if (user) {
        await prisma.user.update({
          where: { id: user.id },
          data: { designation: profile.designation, sector: profile.sector, email: profile.email }
        });
      }
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update settings' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

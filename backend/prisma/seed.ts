import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 1. Create a City
  const city = await prisma.city.upsert({
    where: { name: 'Metropolis' },
    update: {},
    create: {
      name: 'Metropolis',
      lat: 40.7128,
      lng: -74.0060,
      country: 'USA'
    }
  });

  // 2. Create AQI Records (Time-series mock)
  await prisma.aQIRecord.createMany({
    data: [
      { cityId: city.id, aqi: 42, pm25: 12.5, temp: 24, humidity: 45 },
      { cityId: city.id, aqi: 45, pm25: 14.2, temp: 23, humidity: 46 },
      { cityId: city.id, aqi: 38, pm25: 11.0, temp: 25, humidity: 44 }
    ]
  });

  // 3. Create Hotspots
  await prisma.hotspot.createMany({
    data: [
      { name: 'Industrial Zone A', lat: 40.7128, lng: -74.0060, aqi: 155, pm25: 65, isActive: true },
      { name: 'Downtown Traffic Hub', lat: 40.7580, lng: -73.9855, aqi: 112, pm25: 42, isActive: true },
      { name: 'Eastside Construction', lat: 40.7250, lng: -73.9900, aqi: 180, pm25: 85, isActive: true }
    ]
  });

  // 4. Create Pollution Sources
  await prisma.pollutionSource.createMany({
    data: [
      { name: 'Power Plant', type: 'Industrial', impactLevel: 'High', lat: 40.7000, lng: -74.0200 },
      { name: 'Main Highway', type: 'Traffic', impactLevel: 'High', lat: 40.7300, lng: -73.9800 },
      { name: 'City Center Site', type: 'Construction', impactLevel: 'Medium', lat: 40.7500, lng: -74.0000 }
    ]
  });

  console.log('Database seeded successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

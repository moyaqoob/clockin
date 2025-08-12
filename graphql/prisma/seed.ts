import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Manager
  const manager = await prisma.user.create({
    data: {
      auth0Id: 'auth0|manager123',
      username: 'manager1',
      role: "MANAGER"
    }
  });

  // Care Workers
  const careWorker1 = await prisma.user.create({
    data: {
      auth0Id: 'auth0|worker001',
      username: 'alice',
      role: "CARE_WORKER"
    }
  });

  const careWorker2 = await prisma.user.create({
    data: {
      auth0Id: 'auth0|worker002',
      username: 'bob',
      role: "CARE_WORKER"
    }
  });

  // Location
  const location = await prisma.location.create({
    data: {
      name: 'City Hospital',
      lat: 12.971598,
      lng: 77.594566,
      radiusM: 2000
    }
  });

  // Shifts
  await prisma.shift.createMany({
    data: [
      {
        userId: careWorker1.id,
        locationId: location.id,
        startedAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hrs ago
        endedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),   // 1 hr ago
        startLat: 12.972,
        startLng: 77.595,
        endLat: 12.973,
        endLng: 77.596,
        startNote: 'Started early',
        endNote: 'End of shift'
      },
      {
        userId: careWorker2.id,
        locationId: location.id,
        startedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hrs ago
        endedAt: null, // Still working
        startLat: 12.9717,
        startLng: 77.5945,
        startNote: 'Arrived on time'
      }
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

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Create users
  const password = await bcrypt.hash('password123', 10);

  const user1 = await prisma.user.upsert({
    where: { email: 'john@example.com' },
    update: {},
    create: {
      email: 'john@example.com',
      password,
      name: 'John Doe',
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'jane@example.com' },
    update: {},
    create: {
      email: 'jane@example.com',
      password,
      name: 'Jane Smith',
    },
  });

  const user3 = await prisma.user.upsert({
    where: { email: 'bob@example.com' },
    update: {},
    create: {
      email: 'bob@example.com',
      password,
      name: 'Bob Johnson',
    },
  });

  // Create listings
  const listing1 = await prisma.listing.create({
    data: {
      title: 'Cozy Downtown Apartment',
      description: 'Beautiful 2-bedroom apartment in the heart of downtown. Perfect for couples or small families.',
      type: 'apartment',
      location: 'New York, NY',
      price: 150,
      bedrooms: 2,
      bathrooms: 1,
      imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      ownerId: user1.id,
    },
  });

  const listing2 = await prisma.listing.create({
    data: {
      title: 'Modern Beach House',
      description: 'Stunning beachfront property with ocean views. Great for a relaxing vacation.',
      type: 'house',
      location: 'Miami, FL',
      price: 300,
      bedrooms: 4,
      bathrooms: 3,
      imageUrl: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800',
      ownerId: user2.id,
    },
  });

  const listing3 = await prisma.listing.create({
    data: {
      title: 'Quaint Studio in Brooklyn',
      description: 'Charming studio apartment in a quiet Brooklyn neighborhood. Close to subway.',
      type: 'room',
      location: 'Brooklyn, NY',
      price: 80,
      bedrooms: 0,
      bathrooms: 1,
      imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800',
      ownerId: user1.id,
    },
  });

  const listing4 = await prisma.listing.create({
    data: {
      title: 'Luxury Penthouse Suite',
      description: 'Top-floor penthouse with panoramic city views. Fully furnished and modern amenities.',
      type: 'apartment',
      location: 'Los Angeles, CA',
      price: 500,
      bedrooms: 3,
      bathrooms: 2,
      imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      ownerId: user3.id,
    },
  });

  const listing5 = await prisma.listing.create({
    data: {
      title: 'Mountain Cabin Retreat',
      description: 'Rustic cabin surrounded by nature. Perfect for a peaceful getaway.',
      type: 'house',
      location: 'Aspen, CO',
      price: 200,
      bedrooms: 2,
      bathrooms: 1,
      imageUrl: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800',
      ownerId: user2.id,
    },
  });

  console.log('Seeded users and listings:', { user1, user2, user3, listing1, listing2, listing3, listing4, listing5 });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

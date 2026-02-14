/**
 * DreamDay database seed
 * Run from root: npm run db:seed (requires DATABASE_URL in .env or packages/prisma-schema/.env)
 */
import 'dotenv/config';
import { PrismaClient } from '@dreamday/prisma-schema';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding DreamDay database...');

  const divDhaka = await prisma.division.upsert({
    where: { name: 'Dhaka' },
    create: { name: 'Dhaka', nameBn: 'ঢাকা' },
    update: {},
  });

  let distDhaka = await prisma.district.findFirst({
    where: { name: 'Dhaka', divisionId: divDhaka.id },
  });
  if (!distDhaka) {
    distDhaka = await prisma.district.create({
      data: { name: 'Dhaka', nameBn: 'ঢাকা', divisionId: divDhaka.id },
    });
  }

  let zone = await prisma.zone.findFirst({
    where: { districtId: distDhaka.id },
  });
  if (!zone) {
    zone = await prisma.zone.create({
      data: { name: 'Gulshan', districtId: distDhaka.id },
    });
  }

  const catVegetables = await prisma.category.upsert({
    where: { slug: 'vegetables' },
    create: { name: 'Vegetables', nameBn: 'সবজি', slug: 'vegetables', isActive: true },
    update: {},
  });
  await prisma.category.upsert({
    where: { slug: 'dairy' },
    create: { name: 'Dairy', nameBn: 'দুগ্ধ', slug: 'dairy', isActive: true },
    update: {},
  });

  const brand = await prisma.brand.upsert({
    where: { name: 'Pran' },
    create: { name: 'Pran', isActive: true },
    update: {},
  });

  const store = await prisma.store.upsert({
    where: { code: 'DD-001' },
    create: {
      name: 'DreamDay Gulshan',
      code: 'DD-001',
      type: 'OWNED',
      status: 'ACTIVE',
      zoneId: zone.id,
      districtId: distDhaka.id,
      addressLine: 'Gulshan 2, Dhaka',
      lat: 23.7806,
      lng: 90.4192,
      phone: '+8801700000001',
      openTime: '08:00',
      closeTime: '22:00',
      isAcceptingOrders: true,
    },
    update: {},
  });

  const existingSlot = await prisma.deliverySlot.findFirst({
    where: { storeId: store.id, label: '9:00 AM - 11:00 AM' },
  });
  if (!existingSlot) {
    await prisma.deliverySlot.create({
      data: {
        storeId: store.id,
        label: '9:00 AM - 11:00 AM',
        startTime: '09:00',
        endTime: '11:00',
        maxOrders: 30,
        isActive: true,
      },
    });
  }

  const product = await prisma.product.upsert({
    where: { slug: 'tomato-fresh' },
    create: {
      name: 'Fresh Tomato',
      nameBn: 'টমেটো',
      slug: 'tomato-fresh',
      description: 'Fresh red tomatoes',
      categoryId: catVegetables.id,
      brandId: brand.id,
      sku: 'TOM-001',
      basePrice: 80,
      mrp: 90,
      images: [],
      tags: ['vegetable', 'fresh'],
      status: 'ACTIVE',
      isFeatured: true,
      searchKeywords: ['tomato', 'vegetable'],
    },
    update: {},
  });

  await prisma.storeInventory.upsert({
    where: { storeId_productId: { storeId: store.id, productId: product.id } },
    create: { storeId: store.id, productId: product.id, quantity: 100, sellingPrice: 80, discountedPrice: 75 },
    update: { quantity: 100 },
  });

  const user = await prisma.user.upsert({
    where: { phone: '+8801711111111' },
    create: {
      phone: '+8801711111111',
      name: 'Test Customer',
      role: 'CUSTOMER',
      status: 'ACTIVE',
      isPhoneVerified: true,
    },
    update: {},
  });

  console.log('Seed complete. Store:', store.code, 'Product:', product.slug, 'User:', user.phone);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

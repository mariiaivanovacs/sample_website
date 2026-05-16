import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const users = [
  {
    name: 'Masha Demo',
    email: 'masha.demo@example.com',
    phone_number: 60123450001,
    address: 'Kuala Lumpur',
    role: Role.Admin,
  },
  {
    name: 'Alex Supporter',
    email: 'alex.supporter@example.com',
    phone_number: 60123450002,
    address: 'Penang',
    role: Role.User,
  },
  {
    name: 'Nina Founder',
    email: 'nina.founder@example.com',
    phone_number: 60123450003,
    address: 'Johor Bahru',
    role: Role.User,
  },
];

async function main() {
  const password = await bcrypt.hash('Password123!', 10);

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        name: user.name,
        phone_number: user.phone_number,
        address: user.address,
        role: user.role,
      },
      create: {
        ...user,
        password,
      },
    });
  }

  const count = await prisma.user.count();
  console.log(`Seed complete. Users in database: ${count}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

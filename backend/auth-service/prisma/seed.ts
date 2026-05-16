import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  // Générer un mot de passe fort avec Argon2
  const hashedPassword = await argon2.hash('AdminPass1!');

  await prisma.user.upsert({
    where: { email: 'admin@traffic.com' },
    update: {},
    create: {
      email: 'admin@traffic.com',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  console.log(' Admin user seeded successfully with Argon2');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

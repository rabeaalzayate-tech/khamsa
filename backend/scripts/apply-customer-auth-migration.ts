import path from 'path';
import dotenv from 'dotenv';

const targetArg = process.argv.find(a => a.startsWith('--target='));
const target = targetArg?.split('=')[1];

if (target !== 'staging' && target !== 'production') {
  throw new Error('Usage: tsx scripts/apply-customer-auth-migration.ts --target=staging|production');
}

const envFile = target === 'staging' ? '../.env.staging' : '../.env.production';
dotenv.config({ path: path.resolve(__dirname, envFile), override: true });

if (target === 'production' && process.env.DATABASE_URL?.includes('@127.0.0.1:3306/')) {
  process.env.DATABASE_URL = process.env.DATABASE_URL.replace(
    '@127.0.0.1:3306/',
    '@srv1429.hstgr.io:3306/',
  );
}

async function main() {
  const { prisma } = await import('../src/config/prisma.config');

  // 1. Add CUSTOMER to users.role ENUM (additive, preserves all existing ADMIN/EDITOR rows)
  await prisma.$executeRawUnsafe(
    `ALTER TABLE users MODIFY COLUMN role ENUM('ADMIN', 'EDITOR', 'CUSTOMER') NOT NULL DEFAULT 'EDITOR'`,
  );

  // 2. Check if store_orders.userId already exists
  const cols = (await prisma.$queryRawUnsafe(
    `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'store_orders' AND COLUMN_NAME = 'userId'`,
  )) as Array<{ COLUMN_NAME: string }>;

  if (cols.length === 0) {
    await prisma.$executeRawUnsafe(
      `ALTER TABLE store_orders ADD COLUMN userId VARCHAR(255) NULL AFTER idempotencyKey`,
    );
    await prisma.$executeRawUnsafe(
      `CREATE INDEX store_orders_userId_idx ON store_orders (userId)`,
    );
  }

  console.log(
    JSON.stringify({
      status: 'MIGRATION_APPLIED',
      target,
      userIdColumnAdded: cols.length === 0,
    }),
  );
  await prisma.$disconnect();
}

main().catch(err => {
  console.error('MIGRATION FAILED:', err);
  process.exit(1);
});

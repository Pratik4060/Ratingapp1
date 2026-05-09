import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

// Create a local instance instead of importing
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed...");

  const adminPassword = await bcrypt.hash("Admin@123", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {
      password: adminPassword,
      role: "SYSTEM_ADMIN",
    },
    create: {
      name: "System Administrator",
      email: "admin@example.com",
      password: adminPassword,
      address: "123 Admin Street, City, Country 12345",
      role: "SYSTEM_ADMIN",
    },
  });

  console.log(`✅ Admin user created/updated: ${admin.email}`);
  console.log(`🔑 Password: Admin@123`);
  console.log(`📋 Role: ${admin.role}`);
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

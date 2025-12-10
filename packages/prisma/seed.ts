import { PrismaClient, Role } from "../lib/generated/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed...");

  // Admin kullanıcı oluştur
  const adminUsername = "admin";
  const adminPassword = "admin123"; // Varsayılan şifre - lütfen değiştirin!
  const adminName = "Admin User";

  // Mevcut admin kontrolü
  const existingAdmin = await prisma.user.findUnique({
    where: { username: adminUsername },
  });

  if (existingAdmin) {
    // Mevcut kullanıcının rolünü ADMIN yap
    if (existingAdmin.role !== Role.ADMIN) {
      await prisma.user.update({
        where: { username: adminUsername },
        data: { role: Role.ADMIN },
      });
      console.log("✅ Existing user role updated to ADMIN!");
      console.log(`   Username: ${adminUsername}`);
    } else {
      console.log("✅ Admin user already exists!");
      console.log(`   Username: ${adminUsername}`);
    }
    return;
  }

  // Şifreyi hash'le
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  // Admin kullanıcı oluştur
  const admin = await prisma.user.create({
    data: {
      name: adminName,
      username: adminUsername,
      passwordHash: passwordHash,
      role: Role.ADMIN,
    },
  });

  console.log("✅ Admin user created successfully!");
  console.log(`   ID: ${admin.id}`);
  console.log(`   Username: ${admin.username}`);
  console.log(`   Name: ${admin.name}`);
  console.log(`   Role: ${admin.role}`);
  console.log(`   Password: ${adminPassword} ⚠️  (Please change this!)`);
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


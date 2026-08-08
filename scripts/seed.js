const bcrypt = require('bcryptjs');

async function seed() {
  console.log('🌱 Seeding UniMind database...');
  const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Ahmed1962007##';
  const hashedPassword = await bcrypt.hash(adminPassword, 12);

  console.log();
  console.log();
  console.log('🎉 Seed script executed successfully!');
}

seed();

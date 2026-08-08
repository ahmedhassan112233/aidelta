import bcrypt from 'bcryptjs';
import dbConnect from '../src/lib/db';
import Admin from '../src/models/Admin';
import University from '../src/models/University';
import Faculty from '../src/models/Faculty';
import Subject from '../src/models/Subject';

export async function seedDatabase() {
  await dbConnect();

  console.log('🌱 Starting UniMind Database Seed...');

  // 1. Seed Admin
  const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Ahmed1962007##';
  const hashedPassword = await bcrypt.hash(adminPassword, 12);

  const existingAdmin = await Admin.findOne({ username: adminUsername });
  if (!existingAdmin) {
    await Admin.create({
      username: adminUsername,
      email: 'admin@unimind.edu',
      passwordHash: hashedPassword,
      role: 'super_admin',
      permissions: ['*'],
      isActive: true
    });
    console.log();
  } else {
    existingAdmin.passwordHash = hashedPassword;
    await existingAdmin.save();
    console.log();
  }

  // 2. Seed Demo University, Faculty, Subject
  let uni = await University.findOne({ code: 'CU' });
  if (!uni) {
    uni = await University.create({
      name: 'جامعة القاهرة',
      code: 'CU',
      location: 'الجيزة، مصر',
      isActive: true
    });
    console.log('✅ Demo University Created: جامعة القاهرة');
  }

  let faculty = await Faculty.findOne({ name: 'حاسبات وذكاء اصطناعي' });
  if (!faculty) {
    faculty = await Faculty.create({
      name: 'حاسبات وذكاء اصطناعي',
      universityId: uni._id,
      departments: ['علوم الحاسب', 'الذكاء الاصطناعي', 'نظم المعلومات'],
      levels: [1, 2, 3, 4],
      semesters: [1, 2]
    });
    console.log('✅ Demo Faculty Created: حاسبات وذكاء اصطناعي');
  }

  let subject = await Subject.findOne({ code: 'CS201' });
  if (!subject) {
    await Subject.create({
      name: 'هياكل البيانات والخوارزميات',
      code: 'CS201',
      facultyId: faculty._id,
      level: 2,
      semester: 1,
      description: 'مادة أساسية تغطي المصفوفات، القوائم الموصولة، الأشجار والرسوم البيانية.'
    });
    console.log('✅ Demo Subject Created: هياكل البيانات والخوارزميات (CS201)');
  }

  console.log('🎉 Database seeding completed successfully!');
}

if (require.main === module) {
  seedDatabase().then(() => process.exit(0)).catch((err) => {
    console.error('❌ Seed error:', err);
    process.exit(1);
  });
}

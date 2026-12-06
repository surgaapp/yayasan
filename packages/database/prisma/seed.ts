import { config } from 'dotenv';
import { resolve } from 'path';
config({ path: resolve(__dirname, '../../../.env') });
import { PrismaClient, UserRole, UserStatus, PostStatus, PostType, GalleryType } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding Cahaya Addaroin database...');

  // ---------- Super Admin ----------
  const passwordHash = await bcrypt.hash('Admin@2026', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@cahayaaddaroin.or.id' },
    update: {},
    create: {
      email: 'admin@cahayaaddaroin.or.id',
      fullName: 'Super Admin',
      passwordHash,
      status: UserStatus.ACTIVE,
      emailVerifiedAt: new Date(),
      roles: {
        create: [{ role: UserRole.SUPER_ADMIN }, { role: UserRole.ADMIN }],
      },
    },
  });
  console.log('✓ Admin:', admin.email, '(password: Admin@2026)');

  // ---------- Site Settings ----------
  const settings: Array<[string, unknown]> = [
    ['site.name', 'Yayasan Cahaya Addaroin'],
    ['site.tagline', 'Menebar Cahaya, Merajut Kebaikan'],
    ['site.description', 'Yayasan sosial, pendidikan, dan keagamaan Cahaya Addaroin.'],
    ['site.email', 'info@cahayaaddaroin.or.id'],
    ['site.phone', ''],
    ['site.address', ''],
    ['site.logo', ''],
    ['site.favicon', ''],
    ['social.facebook', ''],
    ['social.instagram', ''],
    ['social.youtube', ''],
    ['donation.bankAccounts', [
      { bank: 'BSI', accountNumber: '0000000000', accountName: 'Yayasan Cahaya Addaroin' },
    ]],
  ];
  for (const [key, value] of settings) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value: value as never },
      create: { key, value: value as never },
    });
  }
  console.log('✓ Site settings');

  // ---------- Categories ----------
  const cats = ['Berita', 'Kegiatan', 'Pengumuman', 'Artikel'];
  for (const name of cats) {
    await prisma.category.upsert({
      where: { slug: name.toLowerCase() },
      update: {},
      create: { slug: name.toLowerCase(), name },
    });
  }
  console.log('✓ Categories');

  // ---------- Sample Page ----------
  await prisma.post.upsert({
    where: { slug: 'tentang-kami' },
    update: {},
    create: {
      slug: 'tentang-kami',
      type: PostType.PAGE,
      status: PostStatus.PUBLISHED,
      title: 'Tentang Kami',
      content: '# Tentang Yayasan Cahaya Addaroin\n\nYayasan ini bergerak di bidang sosial, pendidikan, dan keagamaan...',
      publishedAt: new Date(),
      authorId: admin.id,
    },
  });

  // ---------- Sample Gallery ----------
  await prisma.gallery.upsert({
    where: { slug: 'kegiatan-ramadhan' },
    update: {},
    create: {
      slug: 'kegiatan-ramadhan',
      title: 'Kegiatan Ramadhan',
      description: 'Dokumentasi kegiatan selama Ramadhan',
      type: GalleryType.MIXED,
    },
  });

  // ---------- Academic Year ----------
  await prisma.academicYear.upsert({
    where: { name: '2026/2027' },
    update: {},
    create: {
      name: '2026/2027',
      startDate: new Date('2026-07-01'),
      endDate: new Date('2027-06-30'),
      isActive: true,
    },
  });

  // ---------- Pengajian Group ----------
  await prisma.pengajianGroup.create({
    data: {
      name: 'Pengajian Mingguan Ibu-Ibu',
      description: 'Pengajian rutin setiap pekan',
      schedule: 'Setiap Jumat 15:30',
      meetingDay: 5,
      meetingTime: '15:30',
      location: 'Aula Yayasan',
    },
  }).catch(() => null);

  console.log('✅ Seed selesai.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

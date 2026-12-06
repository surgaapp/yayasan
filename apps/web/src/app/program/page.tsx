import Link from 'next/link';
import { Card, CardContent } from '@cahaya/ui';
import { HandHeart, GraduationCap, BookOpen, Users, ArrowRight } from 'lucide-react';

export const metadata = { title: 'Program – Yayasan Cahaya Addaroin' };

const programs = [
  {
    icon: HandHeart,
    color: 'bg-rose-500',
    category: 'Sosial',
    title: 'Donasi & Santunan',
    desc: 'Penghimpunan dan penyaluran zakat, infaq, shodaqoh, dan wakaf kepada yatim, piatu, dhuafa, janda, lansia, dan penyandang disabilitas.',
    highlights: ['Santunan rutin bulanan', 'Santunan hari raya (Idul Fitri & Idul Adha)', 'Beasiswa pendidikan', 'Bantuan kebutuhan mendesak'],
    cta: { label: 'Donasi Sekarang', href: '/donasi' },
  },
  {
    icon: GraduationCap,
    color: 'bg-blue-500',
    category: 'Pendidikan',
    title: 'TPA & Pendidikan Al-Qur\'an',
    desc: 'Program pendidikan Al-Qur\'an bagi anak-anak dengan kurikulum terarah, pengajar berpengalaman, serta suasana belajar yang menyenangkan.',
    highlights: ['Kelas iqro & tahsin', 'Tahfidz Al-Qur\'an', 'Belajar fiqih dasar', 'Penerimaan murid baru setiap semester'],
    cta: { label: 'Daftar Murid Baru', href: '/pendidikan/pendaftaran' },
  },
  {
    icon: BookOpen,
    color: 'bg-emerald-500',
    category: 'Keagamaan',
    title: 'Pengajian Rutin',
    desc: 'Pembinaan rohani melalui pengajian mingguan yang terbuka untuk seluruh lapisan masyarakat — laki-laki maupun perempuan.',
    highlights: ['Kajian tafsir Al-Qur\'an', 'Kajian hadits pilihan', 'Tausiyah oleh ustadz tamu', 'Silaturahmi antarjamaah'],
    cta: { label: 'Bergabung sebagai Jamaah', href: '/pengajian/daftar' },
  },
  {
    icon: Users,
    color: 'bg-amber-500',
    category: 'Sosial',
    title: 'Pendaftaran Penerima Santunan',
    desc: 'Program pengajuan dan verifikasi calon penerima santunan agar bantuan tersalur tepat sasaran kepada yang benar-benar membutuhkan.',
    highlights: ['Kategori yatim, piatu, dhuafa, lansia', 'Verifikasi lapangan', 'Penyaluran terprogram', 'Laporan transparan'],
    cta: { label: 'Daftar Penerima Santunan', href: '/santunan' },
  },
];

export default function ProgramPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
            Program Kami
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">
            Empat Pilar Program
          </h1>
          <p className="mt-4 text-lg text-brand-50/90">
            Setiap program dirancang untuk memberi dampak nyata bagi masyarakat.
          </p>
        </div>
      </section>

      {/* Programs */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          {programs.map((p) => {
            const Icon = p.icon;
            return (
              <Card key={p.title} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className={`${p.color} px-6 py-5 text-white`}>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider opacity-80">{p.category}</p>
                        <h3 className="font-display text-xl font-bold">{p.title}</h3>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{p.desc}</p>
                    <ul className="mt-4 space-y-2">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-500 flex-shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={p.cta.href}
                      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
                    >
                      {p.cta.label} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </>
  );
}

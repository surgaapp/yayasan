import Link from 'next/link';
import { Card, CardContent } from '@cahaya/ui';
import { BookOpen, Calendar, Users, Heart, ArrowRight, Clock } from 'lucide-react';

export const metadata = { title: 'Pengajian Rutin – Yayasan Cahaya Addaroin' };

const jadwal = [
  { hari: 'Senin', waktu: '19.30 – 21.00 WIB', materi: 'Kajian Tafsir Al-Qur\'an', peserta: 'Umum (Bapak/Ibu)' },
  { hari: 'Rabu', waktu: '19.30 – 21.00 WIB', materi: 'Kajian Hadits Pilihan', peserta: 'Umum (Bapak/Ibu)' },
  { hari: 'Jumat', waktu: '13.00 – 14.30 WIB', materi: 'Tausiyah Jumat', peserta: 'Bapak-bapak' },
  { hari: 'Sabtu', waktu: '08.00 – 09.30 WIB', materi: 'Kajian Ibu-Ibu', peserta: 'Ibu-ibu' },
];

const benefits = [
  { icon: BookOpen, title: 'Ilmu yang Bermanfaat', desc: 'Dipandu oleh ustadz berpengalaman dengan materi kajian yang komprehensif.' },
  { icon: Heart, title: 'Penguatan Iman', desc: 'Siraman rohani rutin untuk menjaga dan meningkatkan keimanan.' },
  { icon: Users, title: 'Silaturahmi', desc: 'Mempererat tali persaudaraan antar sesama jamaah Muslim.' },
  { icon: Calendar, title: 'Konsisten', desc: 'Jadwal tetap mingguan agar mudah direncanakan.' },
];

export default function PengajianPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-700 via-emerald-600 to-brand-700 py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
            Pengajian Rutin
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">
            Majelis Ilmu &amp;<br />Silaturahmi
          </h1>
          <p className="mt-4 text-lg text-emerald-50/90">
            Bergabunglah dengan ratusan jamaah dalam kajian rutin mingguan yang penuh berkah.
          </p>
          <Link
            href="/pengajian/daftar"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent-500 px-6 py-3 font-semibold text-zinc-900 shadow-lg shadow-accent-500/30 hover:bg-accent-400"
          >
            Daftar Jamaah <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Manfaat */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="mb-2 text-center font-display text-3xl font-bold">Manfaat Bergabung</h2>
        <p className="mb-10 text-center text-zinc-500">Raih keberkahan melalui majelis ilmu</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <Card key={b.title}>
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold">{b.title}</h3>
                  <p className="mt-1 text-sm text-zinc-500">{b.desc}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Jadwal */}
      <section className="bg-zinc-50 py-16 dark:bg-zinc-900">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="mb-2 text-center font-display text-3xl font-bold">Jadwal Pengajian</h2>
          <p className="mb-10 text-center text-zinc-500">Pilih sesi yang sesuai dengan jadwal Anda</p>
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-950">
            {jadwal.map((j, i) => (
              <div
                key={j.hari}
                className={`flex flex-wrap items-center gap-4 px-6 py-5 ${i !== jadwal.length - 1 ? 'border-b border-zinc-100 dark:border-zinc-800' : ''}`}
              >
                <div className="w-20 flex-shrink-0">
                  <span className="rounded-xl bg-emerald-500 px-3 py-1.5 text-sm font-semibold text-white">
                    {j.hari}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-500">
                  <Clock className="h-4 w-4" />
                  {j.waktu}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{j.materi}</p>
                  <p className="text-sm text-zinc-500">{j.peserta}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-zinc-400">
            * Jadwal dapat berubah saat hari besar Islam. Informasi terkini via WhatsApp jamaah.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center">
        <BookOpen className="mx-auto mb-4 h-12 w-12 text-emerald-600" />
        <h2 className="font-display text-3xl font-bold">Siap Bergabung?</h2>
        <p className="mt-3 text-zinc-500">
          Daftarkan diri Anda sekarang dan jadilah bagian dari jamaah Cahaya Addaroin.
          Informasi jadwal akan dikirimkan melalui WhatsApp setelah pendaftaran.
        </p>
        <Link
          href="/pengajian/daftar"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
        >
          Daftar Sekarang <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}

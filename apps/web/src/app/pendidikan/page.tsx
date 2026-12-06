import Link from 'next/link';
import { Card, CardContent } from '@cahaya/ui';
import { GraduationCap, BookOpen, Star, Clock, ArrowRight, Users } from 'lucide-react';

export const metadata = { title: 'Pendidikan TPA – Yayasan Cahaya Addaroin' };

const levels = [
  { title: 'Iqro / Pemula', age: 'Usia 4–7 tahun', desc: 'Pengenalan huruf hijaiyah dan dasar membaca Al-Qur\'an.' },
  { title: 'Tahsin / Menengah', age: 'Usia 7–12 tahun', desc: 'Perbaikan bacaan, tajwid, dan hafalan juz \'amma.' },
  { title: 'Tahfidz / Lanjutan', age: 'Usia 10+ tahun', desc: 'Program hafalan Al-Qur\'an dengan pembimbing berdedikasi.' },
];

const faqs = [
  { q: 'Kapan pendaftaran dibuka?', a: 'Pendaftaran dibuka setiap awal semester (Januari dan Juli). Anda dapat mendaftar secara online melalui formulir pendaftaran.' },
  { q: 'Berapa biaya pendidikan?', a: 'TPA Cahaya Addaroin menerapkan biaya yang sangat terjangkau. Tersedia beasiswa penuh bagi murid dari keluarga tidak mampu.' },
  { q: 'Bagaimana jadwal belajar?', a: 'Kelas berlangsung setiap hari Senin–Jumat sore, pukul 15.30–17.00 WIB.' },
  { q: 'Apa saja yang dipelajari?', a: 'Murid belajar membaca Al-Qur\'an, tajwid, hafalan, doa sehari-hari, dan fiqih ibadah dasar.' },
];

export default function PendidikanPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-brand-700 py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
            TPA &amp; Pendidikan Al-Qur'an
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">
            Pendidikan Islami<br />untuk Generasi Qurani
          </h1>
          <p className="mt-4 text-lg text-blue-50/90">
            Program TPA yang terstruktur dengan pengajar berpengalaman dan suasana belajar yang menyenangkan.
          </p>
          <Link
            href="/pendidikan/pendaftaran"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent-500 px-6 py-3 font-semibold text-zinc-900 shadow-lg shadow-accent-500/30 hover:bg-accent-400"
          >
            Daftar Murid Baru <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Keunggulan */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="mb-2 text-center font-display text-3xl font-bold">Keunggulan Program</h2>
        <p className="mb-10 text-center text-zinc-500">Mengapa memilih TPA Cahaya Addaroin?</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: BookOpen, title: 'Kurikulum Terstruktur', desc: 'Materi tersusun dari dasar hingga lanjutan secara sistematis.' },
            { icon: Star, title: 'Pengajar Berpengalaman', desc: 'Dibimbing oleh ustadz dan ustadzah yang berdedikasi.' },
            { icon: Users, title: 'Kelas Kecil', desc: 'Rasio guru-murid yang ideal agar belajar lebih efektif.' },
            { icon: Clock, title: 'Jadwal Fleksibel', desc: 'Kelas sore hari agar tidak mengganggu sekolah formal.' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title}>
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-zinc-500">{item.desc}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Tingkatan */}
      <section className="bg-zinc-50 py-16 dark:bg-zinc-900">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="mb-2 text-center font-display text-3xl font-bold">Tingkatan Kelas</h2>
          <p className="mb-10 text-center text-zinc-500">Program disesuaikan dengan usia dan kemampuan</p>
          <div className="space-y-4">
            {levels.map((l, i) => (
              <div key={l.title} className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-950">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-blue-500 text-white font-bold">
                  {i + 1}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-semibold text-lg">{l.title}</h3>
                    <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                      {l.age}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-500">{l.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16">
        <h2 className="mb-8 font-display text-3xl font-bold">Pertanyaan Umum</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
              <h3 className="font-semibold">{faq.q}</h3>
              <p className="mt-2 text-sm text-zinc-500">{faq.a}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/pendidikan/pendaftaran"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <GraduationCap className="h-5 w-5" />
            Daftar Sekarang
          </Link>
        </div>
      </section>
    </>
  );
}

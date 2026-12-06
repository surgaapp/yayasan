import { Heart, Target, Eye, Users } from 'lucide-react';
import { Card, CardContent } from '@cahaya/ui';

export const metadata = { title: 'Tentang Kami – Yayasan Cahaya Addaroin' };

const values = [
  { icon: Heart, title: 'Keikhlasan', desc: 'Setiap kegiatan dilandasi niat tulus karena Allah SWT.' },
  { icon: Target, title: 'Amanah', desc: 'Setiap titipan dikelola dengan penuh tanggung jawab dan transparansi.' },
  { icon: Eye, title: 'Profesional', desc: 'Program dijalankan secara terencana, terukur, dan tepat sasaran.' },
  { icon: Users, title: 'Kebersamaan', desc: 'Membangun sinergi bersama masyarakat demi manfaat yang lebih luas.' },
];

export default function TentangPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
            Tentang Kami
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">
            Yayasan Cahaya Addaroin
          </h1>
          <p className="mt-4 text-lg text-brand-50/90">
            Lembaga sosial, pendidikan, dan keagamaan yang hadir untuk masyarakat.
          </p>
        </div>
      </section>

      {/* Sejarah */}
      <section className="mx-auto max-w-4xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold">Sejarah Yayasan</h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Yayasan Cahaya Addaroin berdiri atas semangat kepedulian terhadap sesama dan
              keinginan menyebarkan nilai-nilai keislaman di tengah masyarakat. Bermula dari
              kegiatan pengajian kecil di lingkungan setempat, yayasan ini berkembang menjadi
              lembaga yang mengelola program pendidikan TPA, santunan yatim &amp; dhuafa,
              serta pembinaan jamaah secara terstruktur.
            </p>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Dengan dukungan donatur dan relawan yang terus bertambah, yayasan terus
              berinovasi untuk memberikan layanan yang lebih baik dan menjangkau lebih banyak
              penerima manfaat.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <div className="flex h-64 w-64 items-center justify-center rounded-3xl bg-brand-600/10">
              <Heart className="h-24 w-24 text-brand-600 opacity-60" />
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="bg-zinc-50 py-16 dark:bg-zinc-900">
        <div className="mx-auto max-w-4xl px-4">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-8 shadow-sm dark:bg-zinc-950">
              <Eye className="mb-4 h-8 w-8 text-brand-600" />
              <h3 className="font-display text-2xl font-bold">Visi</h3>
              <p className="mt-3 text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Menjadi yayasan sosial, pendidikan, dan keagamaan yang terpercaya, profesional,
                dan berdampak nyata bagi masyarakat.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-8 shadow-sm dark:bg-zinc-950">
              <Target className="mb-4 h-8 w-8 text-brand-600" />
              <h3 className="font-display text-2xl font-bold">Misi</h3>
              <ul className="mt-3 space-y-2 text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed list-disc list-inside">
                <li>Menyelenggarakan pendidikan Al-Qur'an berkualitas bagi anak-anak.</li>
                <li>Menyalurkan santunan kepada yatim, piatu, dhuafa, dan lansia.</li>
                <li>Membina jamaah melalui pengajian rutin yang konsisten.</li>
                <li>Mengelola dana umat secara transparan dan amanah.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Nilai-Nilai */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="mb-2 text-center font-display text-3xl font-bold">Nilai-Nilai Kami</h2>
        <p className="mb-10 text-center text-zinc-500">Landasan dalam setiap langkah kami</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <Card key={v.title} className="text-center">
                <CardContent className="pt-8 pb-6">
                  <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-lg">{v.title}</h3>
                  <p className="mt-2 text-sm text-zinc-500">{v.desc}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </>
  );
}

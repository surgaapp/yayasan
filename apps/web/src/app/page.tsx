import Link from 'next/link';
import { Card, CardContent } from '@cahaya/ui';
import { HandHeart, GraduationCap, BookOpen, Users, ArrowRight } from 'lucide-react';

const modules = [
  {
    title: 'Donasi & Santunan',
    desc: 'Salurkan zakat, infaq, shodaqoh, atau wakaf Anda melalui kami.',
    href: '/donasi',
    icon: HandHeart,
    color: 'bg-rose-500',
  },
  {
    title: 'Pendidikan TPA',
    desc: 'Pendaftaran murid baru & portal orang tua siswa.',
    href: '/pendidikan',
    icon: GraduationCap,
    color: 'bg-blue-500',
  },
  {
    title: 'Pengajian Rutin',
    desc: 'Bergabung dengan jamaah pengajian mingguan.',
    href: '/pengajian',
    icon: BookOpen,
    color: 'bg-emerald-500',
  },
  {
    title: 'Penerima Santunan',
    desc: 'Pendaftaran calon penerima santunan yatim & dhuafa.',
    href: '/santunan',
    icon: Users,
    color: 'bg-amber-500',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 text-white">
        <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] [background-size:24px_24px]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
              Yayasan Cahaya Addaroin
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-6xl">
              Menebar Cahaya,<br />Merajut Kebaikan.
            </h1>
            <p className="mt-4 text-lg text-brand-50/90">
              Yayasan sosial, pendidikan, dan keagamaan yang bergerak di bidang santunan,
              pendidikan TPA, dan pembinaan jamaah pengajian rutin.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/donasi"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-6 py-3 font-semibold text-zinc-900 shadow-lg shadow-accent-500/30 hover:bg-accent-400"
              >
                Donasi Sekarang <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/program"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-semibold backdrop-blur hover:bg-white/10"
              >
                Lihat Program
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="mb-2 text-center font-display text-3xl font-bold">Layanan Kami</h2>
        <p className="mb-10 text-center text-zinc-500">Empat pilar program yayasan</p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {modules.map((m) => {
            const Icon = m.icon;
            return (
              <Link key={m.href} href={m.href}>
                <Card className="h-full transition-all hover:-translate-y-1 hover:shadow-lg">
                  <CardContent className="pt-6">
                    <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white ${m.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold">{m.title}</h3>
                    <p className="mt-1 text-sm text-zinc-500">{m.desc}</p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

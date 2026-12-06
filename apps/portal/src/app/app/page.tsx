import Link from 'next/link';
import { ThemeToggle } from '@cahaya/ui';
import { Bell, GraduationCap, BookOpen, HandHeart, ChevronRight } from 'lucide-react';

const QUICK = [
  { href: '/app/pengajian', label: 'Pengajian', icon: BookOpen, color: 'bg-emerald-500' },
  { href: '/app/anak', label: 'Anak Saya', icon: GraduationCap, color: 'bg-blue-500' },
  { href: '/app/donasi', label: 'Donasi Saya', icon: HandHeart, color: 'bg-rose-500' },
  { href: '/app/notifikasi', label: 'Notifikasi', icon: Bell, color: 'bg-amber-500' },
];

export default function PortalHome() {
  return (
    <div>
      {/* Hero */}
      <div className="safe-top bg-gradient-to-br from-brand-700 to-brand-600 px-5 pb-8 pt-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs opacity-80">Assalamu&apos;alaikum,</div>
            <div className="text-xl font-bold">Selamat Datang</div>
          </div>
          <ThemeToggle />
        </div>
        <Link
          href="/app/notifikasi"
          className="mt-5 flex items-center gap-3 rounded-2xl bg-white/10 p-3 backdrop-blur"
        >
          <Bell className="h-5 w-5" />
          <div className="flex-1 text-sm">Tidak ada notifikasi baru</div>
          <ChevronRight className="h-4 w-4 opacity-70" />
        </Link>
      </div>

      {/* Quick Actions */}
      <div className="-mt-4 grid grid-cols-4 gap-3 px-5">
        {QUICK.map((q) => {
          const Icon = q.icon;
          return (
            <Link
              key={q.href}
              href={q.href}
              className="flex flex-col items-center gap-1.5 rounded-2xl border border-zinc-200 bg-white p-3 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${q.color}`}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-medium">{q.label}</span>
            </Link>
          );
        })}
      </div>

      <div className="px-5 py-6">
        <h2 className="mb-3 text-sm font-semibold">Aktivitas Terbaru</h2>
        <div className="rounded-2xl border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-500 dark:border-zinc-700">
          Belum ada aktivitas.
        </div>
      </div>
    </div>
  );
}

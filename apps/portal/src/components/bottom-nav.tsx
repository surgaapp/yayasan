'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Calendar, Bell, User, BookOpen } from 'lucide-react';

const TABS = [
  { href: '/app', label: 'Beranda', icon: Home },
  { href: '/app/jadwal', label: 'Jadwal', icon: Calendar },
  { href: '/app/pengajian', label: 'Pengajian', icon: BookOpen },
  { href: '/app/notifikasi', label: 'Notifikasi', icon: Bell },
  { href: '/app/profil', label: 'Profil', icon: User },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-zinc-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/95">
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {TABS.map((t) => {
          const active = pathname === t.href || pathname?.startsWith(t.href + '/');
          const Icon = t.icon;
          return (
            <li key={t.href}>
              <Link
                href={t.href}
                className={`flex flex-col items-center gap-0.5 py-2 text-[10px] font-medium ${
                  active ? 'text-brand-600' : 'text-zinc-500'
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? 'fill-brand-600/10' : ''}`} />
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

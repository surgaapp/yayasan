'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@cahaya/ui';
import { LayoutDashboard, FileText, Image as ImageIcon, HandHeart, Calendar, Users, GraduationCap, BookOpen, Settings, Bell } from 'lucide-react';

const NAV = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { group: 'CMS' },
  { href: '/dashboard/posts', label: 'Posts & Pages', icon: FileText },
  { href: '/dashboard/media', label: 'Media', icon: ImageIcon },
  { href: '/dashboard/galleries', label: 'Galeri', icon: ImageIcon },
  { group: 'Sosial' },
  { href: '/dashboard/donations', label: 'Donasi', icon: HandHeart },
  { href: '/dashboard/events', label: 'Event', icon: Calendar },
  { href: '/dashboard/santunan', label: 'Santunan', icon: Users },
  { group: 'Pendidikan' },
  { href: '/dashboard/registrations', label: 'Pendaftaran Murid', icon: GraduationCap },
  { href: '/dashboard/classes', label: 'Kelas', icon: GraduationCap },
  { group: 'Keagamaan' },
  { href: '/dashboard/jamaah', label: 'Jamaah & Pengajian', icon: BookOpen },
  { group: 'Sistem' },
  { href: '/dashboard/notifications', label: 'Notifikasi', icon: Bell },
  { href: '/dashboard/settings', label: 'Pengaturan', icon: Settings },
] as const;

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 lg:block">
        <div className="p-6"><div className="text-lg font-bold">Cahaya Admin</div></div>
        <nav className="space-y-1 px-3 pb-6 text-sm">
          {NAV.map((item, i) =>
            'group' in item ? (
              <div key={i} className="px-3 pt-4 pb-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">{item.group}</div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${
                  isActive(item.href)
                    ? 'bg-brand-600 text-white'
                    : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ),
          )}
        </nav>
      </aside>

      <header className="sticky top-0 z-20 flex h-14 items-center justify-end gap-2 border-b border-zinc-200 bg-white/80 px-4 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80 lg:ml-64">
        <ThemeToggle />
      </header>

      <main className="p-6 lg:ml-64">{children}</main>
    </div>
  );
}

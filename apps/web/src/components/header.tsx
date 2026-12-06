'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@cahaya/ui';
import { Heart, Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/tentang', label: 'Tentang' },
  { href: '/program', label: 'Program' },
  { href: '/galeri', label: 'Galeri' },
  { href: '/berita', label: 'Berita' },
  { href: '/pengajian', label: 'Pengajian' },
  { href: '/kontak', label: 'Kontak' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
            <Heart className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="text-base font-bold">Cahaya Addaroin</div>
            <div className="text-xs text-zinc-500">Yayasan Sosial &amp; Pendidikan</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname.startsWith(link.href) ? 'text-brand-600 font-semibold' : 'hover:text-brand-600'}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/donasi"
            className="hidden rounded-xl bg-accent-500 px-4 py-2 text-sm font-semibold text-zinc-900 shadow-sm hover:bg-accent-400 sm:inline-flex"
          >
            Donasi Sekarang
          </Link>
          <button
            className="rounded-xl p-2 md:hidden"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-zinc-200 bg-white/95 px-4 py-4 dark:border-zinc-800 dark:bg-zinc-950/95 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  pathname.startsWith(link.href)
                    ? 'bg-brand-600/10 text-brand-700 dark:text-brand-400'
                    : 'hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/donasi"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-accent-500 px-3 py-2.5 text-center text-sm font-semibold text-zinc-900 hover:bg-accent-400"
            >
              Donasi Sekarang
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

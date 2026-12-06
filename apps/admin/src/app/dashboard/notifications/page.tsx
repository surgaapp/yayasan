'use client';

import { useEffect, useState } from 'react';
import { toast } from '@cahaya/ui';
import { apiAdmin } from '@/lib/api';
import { Bell, CheckCheck } from 'lucide-react';

interface Notification {
  id: string;
  title: string;
  body: string;
  type: string;
  isRead: boolean;
  createdAt: string;
}

export default function NotificationsPage() {
  const [items, setItems] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const data = await apiAdmin<{ items: Notification[] }>('/notifications?limit=50');
      setItems(data.items ?? []);
    } catch {
      toast.error('Gagal memuat notifikasi');
    } finally {
      setLoading(false);
    }
  }

  async function markAllRead() {
    try {
      await apiAdmin('/notifications/read-all', { method: 'POST' });
      toast.success('Semua notifikasi ditandai sudah dibaca');
      load();
    } catch {
      toast.error('Gagal memperbarui notifikasi');
    }
  }

  async function markRead(id: string) {
    try {
      await apiAdmin(`/notifications/${id}/read`, { method: 'POST' });
      setItems((prev) => prev.map((n) => n.id === id ? { ...n, isRead: true } : n));
    } catch { /* silent */ }
  }

  useEffect(() => { load(); }, []);

  const unread = items.filter((n) => !n.isRead).length;

  const TYPE_COLOR: Record<string, string> = {
    DONATION: 'bg-rose-100 text-rose-700',
    REGISTRATION: 'bg-blue-100 text-blue-700',
    SANTUNAN: 'bg-amber-100 text-amber-700',
    JAMAAH: 'bg-emerald-100 text-emerald-700',
    SYSTEM: 'bg-zinc-100 text-zinc-600',
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Notifikasi</h1>
          <p className="text-sm text-zinc-500">{unread > 0 ? `${unread} belum dibaca` : 'Semua sudah dibaca'}</p>
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} className="flex items-center gap-2 text-sm text-brand-600 hover:underline">
            <CheckCheck className="h-4 w-4" /> Tandai semua dibaca
          </button>
        )}
      </div>

      <div className="space-y-2">
        {loading ? (
          <p className="text-center text-sm text-zinc-500">Memuat...</p>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <Bell className="mx-auto mb-3 h-10 w-10 text-zinc-300" />
            <p className="text-sm text-zinc-500">Belum ada notifikasi.</p>
          </div>
        ) : items.map((n) => (
          <div
            key={n.id}
            onClick={() => !n.isRead && markRead(n.id)}
            className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-colors ${n.isRead ? 'border-zinc-100 bg-white dark:border-zinc-800 dark:bg-zinc-900' : 'border-brand-200 bg-brand-50/50 dark:border-brand-800 dark:bg-brand-950/30'}`}
          >
            <div className={`mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl ${TYPE_COLOR[n.type] ?? TYPE_COLOR.SYSTEM}`}>
              <Bell className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className={`text-sm font-medium ${!n.isRead ? 'text-zinc-900 dark:text-white' : 'text-zinc-600 dark:text-zinc-400'}`}>{n.title}</p>
                <span className="flex-shrink-0 text-xs text-zinc-400">{new Date(n.createdAt).toLocaleDateString('id-ID', { dateStyle: 'medium' })}</span>
              </div>
              <p className="mt-0.5 text-sm text-zinc-500">{n.body}</p>
            </div>
            {!n.isRead && <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-brand-500" />}
          </div>
        ))}
      </div>
    </div>
  );
}

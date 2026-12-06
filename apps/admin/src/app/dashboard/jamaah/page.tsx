'use client';

import { useEffect, useState } from 'react';
import { Button, toast } from '@cahaya/ui';
import { apiAdmin } from '@/lib/api';
import { UserCheck, UserX } from 'lucide-react';

interface Jamaah {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  address?: string;
  gender: string;
  status: string;
  createdAt: string;
}

const STATUS_COLOR: Record<string, string> = {
  ACTIVE: 'bg-emerald-100 text-emerald-700',
  INACTIVE: 'bg-zinc-100 text-zinc-600',
  PENDING: 'bg-amber-100 text-amber-700',
};

export default function JamaahPage() {
  const [items, setItems] = useState<Jamaah[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  async function load() {
    try {
      const qs = filter !== 'ALL' ? `?status=${filter}` : '';
      const data = await apiAdmin<Jamaah[]>(`/jamaah${qs}`);
      setItems(Array.isArray(data) ? data : []);
    } catch {
      toast.error('Gagal memuat data jamaah');
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id: string, status: string) {
    try {
      await apiAdmin(`/jamaah/${id}/status`, { method: 'POST', body: JSON.stringify({ status }) });
      toast.success('Status diperbarui');
      load();
    } catch {
      toast.error('Gagal mengubah status');
    }
  }

  useEffect(() => { setLoading(true); load(); }, [filter]);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Jamaah &amp; Pengajian</h1>
        <p className="text-sm text-zinc-500">Daftar jamaah pengajian rutin yang terdaftar.</p>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {['ALL', 'PENDING', 'ACTIVE', 'INACTIVE'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-xl px-4 py-1.5 text-sm font-medium transition-colors ${filter === s ? 'bg-brand-600 text-white' : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300'}`}
          >
            {s === 'ALL' ? `Semua (${items.length})` : s}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        {loading ? (
          <div className="p-8 text-center text-sm text-zinc-500">Memuat...</div>
        ) : items.length === 0 ? (
          <div className="p-8 text-center text-sm text-zinc-500">Belum ada jamaah.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950">
              <tr>
                <th className="px-4 py-3 text-left">Nama</th>
                <th className="px-4 py-3 text-left">WA</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">JK</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Daftar</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {items.map((j) => (
                <tr key={j.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                  <td className="px-4 py-3 font-medium">{j.fullName}</td>
                  <td className="px-4 py-3 text-zinc-500">{j.phone}</td>
                  <td className="px-4 py-3 text-zinc-500">{j.email ?? '-'}</td>
                  <td className="px-4 py-3 text-zinc-500">{j.gender === 'L' ? 'L' : 'P'}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_COLOR[j.status] ?? 'bg-zinc-100'}`}>{j.status}</span>
                  </td>
                  <td className="px-4 py-3 text-zinc-500">{new Date(j.createdAt).toLocaleDateString('id-ID')}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      {j.status !== 'ACTIVE' && (
                        <button onClick={() => updateStatus(j.id, 'ACTIVE')} className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20" title="Aktifkan">
                          <UserCheck className="h-4 w-4" />
                        </button>
                      )}
                      {j.status === 'ACTIVE' && (
                        <button onClick={() => updateStatus(j.id, 'INACTIVE')} className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800" title="Nonaktifkan">
                          <UserX className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

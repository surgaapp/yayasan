'use client';

import { useEffect, useState } from 'react';
import { Button, toast } from '@cahaya/ui';
import { apiAdmin } from '@/lib/api';
import { CheckCircle, Clock, XCircle } from 'lucide-react';

interface Santunan {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  category: string;
  reason: string;
  status: string;
  createdAt: string;
}

const STATUS_COLOR: Record<string, string> = {
  PENDING: 'bg-amber-100 text-amber-700',
  APPROVED: 'bg-emerald-100 text-emerald-700',
  REJECTED: 'bg-red-100 text-red-700',
};

export default function SantunanPage() {
  const [items, setItems] = useState<Santunan[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  async function load() {
    try {
      const qs = filter !== 'ALL' ? `?status=${filter}` : '';
      const data = await apiAdmin<Santunan[]>(`/santunan/applications${qs}`);
      setItems(Array.isArray(data) ? data : []);
    } catch {
      toast.error('Gagal memuat data santunan');
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id: string, action: 'approve' | 'reject') {
    try {
      await apiAdmin(`/santunan/applications/${id}/${action}`, { method: 'POST', body: JSON.stringify({}) });
      toast.success(action === 'approve' ? 'Pengajuan diterima' : 'Pengajuan ditolak');
      load();
    } catch {
      toast.error('Gagal mengubah status');
    }
  }

  useEffect(() => { setLoading(true); load(); }, [filter]);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Penerima Santunan</h1>
        <p className="text-sm text-zinc-500">Kelola pengajuan calon penerima santunan.</p>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-xl px-4 py-1.5 text-sm font-medium transition-colors ${filter === s ? 'bg-brand-600 text-white' : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300'}`}
          >
            {s === 'ALL' ? 'Semua' : s}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {loading ? (
          <p className="text-center text-sm text-zinc-500">Memuat...</p>
        ) : items.length === 0 ? (
          <p className="text-center text-sm text-zinc-500">Belum ada pengajuan.</p>
        ) : items.map((item) => (
          <div key={item.id} className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{item.fullName}</p>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_COLOR[item.status] ?? 'bg-zinc-100'}`}>{item.status}</span>
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs dark:bg-zinc-800">{item.category}</span>
                </div>
                <p className="mt-1 text-sm text-zinc-500">{item.phone} · {item.address}</p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{item.reason}</p>
                <p className="mt-1 text-xs text-zinc-400">{new Date(item.createdAt).toLocaleDateString('id-ID', { dateStyle: 'long' })}</p>
              </div>
              {item.status === 'PENDING' && (
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => updateStatus(item.id, 'approve')}>
                    <CheckCircle className="mr-1 h-4 w-4" /> Terima
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => updateStatus(item.id, 'reject')}>
                    <XCircle className="mr-1 h-4 w-4" /> Tolak
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

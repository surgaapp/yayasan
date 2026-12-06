'use client';

import { useEffect, useState } from 'react';
import { Button, toast } from '@cahaya/ui';
import { apiAdmin } from '@/lib/api';
import { CheckCircle, XCircle } from 'lucide-react';

interface Registration {
  id: string;
  fullName: string;
  nickname?: string;
  birthDate?: string;
  gender: string;
  address: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  status: string;
  createdAt: string;
  academicYear?: { name: string };
}

const STATUS_COLOR: Record<string, string> = {
  PENDING: 'bg-amber-100 text-amber-700',
  ACCEPTED: 'bg-emerald-100 text-emerald-700',
  REJECTED: 'bg-red-100 text-red-700',
  WAITLISTED: 'bg-blue-100 text-blue-700',
};

export default function RegistrationsPage() {
  const [items, setItems] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  async function load() {
    try {
      const qs = filter !== 'ALL' ? `?status=${filter}` : '';
      const data = await apiAdmin<Registration[]>(`/education/registrations${qs}`);
      setItems(Array.isArray(data) ? data : []);
    } catch {
      toast.error('Gagal memuat data pendaftaran');
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id: string, action: 'approve' | 'reject') {
    try {
      await apiAdmin(`/education/registrations/${id}/${action}`, { method: 'POST', body: JSON.stringify({}) });
      toast.success(action === 'approve' ? 'Pendaftaran diterima' : 'Pendaftaran ditolak');
      load();
    } catch {
      toast.error('Gagal mengubah status');
    }
  }

  useEffect(() => { setLoading(true); load(); }, [filter]);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Pendaftaran Murid TPA</h1>
        <p className="text-sm text-zinc-500">Kelola pengajuan pendaftaran murid baru.</p>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {['ALL', 'PENDING', 'ACCEPTED', 'REJECTED', 'WAITLISTED'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-xl px-4 py-1.5 text-sm font-medium transition-colors ${filter === s ? 'bg-brand-600 text-white' : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300'}`}
          >
            {s === 'ALL' ? 'Semua' : s}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        {loading ? (
          <div className="p-8 text-center text-sm text-zinc-500">Memuat...</div>
        ) : items.length === 0 ? (
          <div className="p-8 text-center text-sm text-zinc-500">Belum ada pendaftaran.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950">
              <tr>
                <th className="px-4 py-3 text-left">Nama Murid</th>
                <th className="px-4 py-3 text-left">Orang Tua</th>
                <th className="px-4 py-3 text-left">WA</th>
                <th className="px-4 py-3 text-left">Tahun Ajaran</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Tanggal</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {items.map((r) => (
                <tr key={r.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                  <td className="px-4 py-3 font-medium">{r.fullName}{r.nickname ? ` (${r.nickname})` : ''}</td>
                  <td className="px-4 py-3 text-zinc-500">{r.parentName}</td>
                  <td className="px-4 py-3 text-zinc-500">{r.parentPhone}</td>
                  <td className="px-4 py-3 text-zinc-500">{r.academicYear?.name ?? '-'}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_COLOR[r.status] ?? 'bg-zinc-100'}`}>{r.status}</span>
                  </td>
                  <td className="px-4 py-3 text-zinc-500">{new Date(r.createdAt).toLocaleDateString('id-ID')}</td>
                  <td className="px-4 py-3">
                    {r.status === 'PENDING' && (
                      <div className="flex gap-1">
                        <button onClick={() => updateStatus(r.id, 'approve')} className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20" title="Terima">
                          <CheckCircle className="h-4 w-4" />
                        </button>
                        <button onClick={() => updateStatus(r.id, 'reject')} className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20" title="Tolak">
                          <XCircle className="h-4 w-4" />
                        </button>
                      </div>
                    )}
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

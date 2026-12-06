'use client';

import { useEffect, useState } from 'react';
import { toast } from '@cahaya/ui';
import { apiAdmin } from '@/lib/api';
import { CheckCircle, Clock, XCircle } from 'lucide-react';

interface Donation {
  id: string;
  donorName: string;
  amount: number;
  paymentMethod: string;
  status: string;
  createdAt: string;
  invoiceCode?: string;
  phone?: string;
}

const STATUS_ICON: Record<string, React.ReactNode> = {
  PAID: <CheckCircle className="h-4 w-4 text-emerald-500" />,
  PENDING: <Clock className="h-4 w-4 text-amber-500" />,
  FAILED: <XCircle className="h-4 w-4 text-red-500" />,
  CANCELLED: <XCircle className="h-4 w-4 text-zinc-400" />,
};

function rupiah(n: number) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

export default function DonationsPage() {
  const [items, setItems] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  async function load() {
    try {
      const qs = filter !== 'ALL' ? `?status=${filter}` : '';
      const data = await apiAdmin<{ items: Donation[] }>(`/donations${qs}`);
      setItems(data.items ?? []);
    } catch {
      toast.error('Gagal memuat data donasi');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { setLoading(true); load(); }, [filter]);

  const total = items.filter((d) => d.status === 'PAID').reduce((s, d) => s + d.amount, 0);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Donasi</h1>
        <p className="text-sm text-zinc-500">Daftar seluruh transaksi donasi masuk.</p>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        {['ALL', 'PENDING', 'PAID', 'FAILED'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-xl px-4 py-1.5 text-sm font-medium transition-colors ${filter === s ? 'bg-brand-600 text-white' : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300'}`}
          >
            {s === 'ALL' ? 'Semua' : s}
          </button>
        ))}
        <span className="ml-auto text-sm font-semibold text-emerald-600">Total Terkumpul: {rupiah(total)}</span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        {loading ? (
          <div className="p-8 text-center text-sm text-zinc-500">Memuat...</div>
        ) : items.length === 0 ? (
          <div className="p-8 text-center text-sm text-zinc-500">Belum ada donasi.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950">
              <tr>
                <th className="px-4 py-3 text-left">Invoice</th>
                <th className="px-4 py-3 text-left">Donatur</th>
                <th className="px-4 py-3 text-left">HP</th>
                <th className="px-4 py-3 text-right">Nominal</th>
                <th className="px-4 py-3 text-left">Metode</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Tanggal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {items.map((d) => (
                <tr key={d.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                  <td className="px-4 py-3 font-mono text-xs text-zinc-500">{d.invoiceCode ?? d.id.slice(0, 8)}</td>
                  <td className="px-4 py-3 font-medium">{d.donorName}</td>
                  <td className="px-4 py-3 text-zinc-500">{d.phone ?? '-'}</td>
                  <td className="px-4 py-3 text-right font-semibold">{rupiah(d.amount)}</td>
                  <td className="px-4 py-3 text-zinc-500">{d.paymentMethod}</td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1.5">{STATUS_ICON[d.status] ?? null} {d.status}</span>
                  </td>
                  <td className="px-4 py-3 text-zinc-500">{new Date(d.createdAt).toLocaleDateString('id-ID')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

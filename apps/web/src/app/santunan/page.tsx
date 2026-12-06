'use client';

import { useState } from 'react';
import { Button, Card, CardContent, CardHeader, CardTitle, Input, toast } from '@cahaya/ui';
import { api } from '@/lib/api';

const CATEGORIES = ['YATIM', 'PIATU', 'YATIM_PIATU', 'DHUAFA', 'JANDA', 'LANSIA', 'DISABILITAS', 'LAINNYA'];

export default function DaftarPenerimaSantunanPage() {
  const [form, setForm] = useState({ fullName: '', phone: '', address: '', category: 'YATIM', reason: '' });
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api('/santunan/applications', { method: 'POST', body: JSON.stringify(form) });
      toast.success('Pendaftaran terkirim. Tim kami akan melakukan verifikasi.');
    } catch {
      toast.error('Gagal mendaftar');
    } finally { setLoading(false); }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-2 font-display text-4xl font-bold">Pendaftaran Penerima Santunan</h1>
      <p className="mb-8 text-zinc-500">Daftarkan diri / keluarga sebagai calon penerima santunan.</p>
      <Card>
        <CardHeader><CardTitle>Form Pendaftaran</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <Input placeholder="Nama lengkap" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
            <Input placeholder="Nomor WA" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
            <Input placeholder="Alamat lengkap" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 dark:border-zinc-700 dark:bg-zinc-900">
              {CATEGORIES.map((c) => <option key={c} value={c}>{c.replace('_', ' ')}</option>)}
            </select>
            <textarea
              placeholder="Alasan / kondisi yang dialami"
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
              required
              rows={4}
              className="w-full rounded-xl border border-zinc-300 bg-white p-3 text-sm dark:border-zinc-700 dark:bg-zinc-900"
            />
            <Button type="submit" className="w-full" size="lg" loading={loading}>Kirim Pendaftaran</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

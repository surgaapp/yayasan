'use client';

import { useState } from 'react';
import { Button, Card, CardContent, CardHeader, CardTitle, Input, toast } from '@cahaya/ui';
import { api } from '@/lib/api';

export default function PendaftaranJamaahPage() {
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', address: '', gender: 'L' });
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api('/jamaah/register', { method: 'POST', body: JSON.stringify(form) });
      toast.success('Pendaftaran jamaah berhasil. Anda akan menerima jadwal pengajian via WA.');
    } catch {
      toast.error('Gagal mendaftar');
    } finally { setLoading(false); }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-2 font-display text-4xl font-bold">Pendaftaran Jamaah</h1>
      <p className="mb-8 text-zinc-500">Bergabunglah dengan jamaah pengajian rutin Cahaya Addaroin.</p>
      <Card>
        <CardHeader><CardTitle>Data Jamaah</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <Input placeholder="Nama lengkap" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
            <Input placeholder="Nomor WA" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
            <Input type="email" placeholder="Email (opsional)" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Input placeholder="Alamat" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 dark:border-zinc-700 dark:bg-zinc-900">
              <option value="L">Laki-laki</option>
              <option value="P">Perempuan</option>
            </select>
            <Button type="submit" className="w-full" size="lg" loading={loading}>Daftar Jamaah</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

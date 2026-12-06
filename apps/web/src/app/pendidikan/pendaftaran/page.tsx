'use client';

import { useState, useEffect } from 'react';
import { Button, Card, CardContent, CardHeader, CardTitle, Input, toast } from '@cahaya/ui';
import { api } from '@/lib/api';

interface AcademicYear {
  id: string;
  name: string;
  isActive: boolean;
}

export default function PendaftaranMuridPage() {
  const [form, setForm] = useState({
    fullName: '', nickname: '', birthDate: '', gender: 'L', address: '',
    parentName: '', parentPhone: '', parentEmail: '', academicYearId: '',
  });
  const [loading, setLoading] = useState(false);
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>([]);

  useEffect(() => {
    api<AcademicYear[]>('/education/academic-years?isActive=true')
      .then((years) => {
        setAcademicYears(years);
        const active = years.find((y) => y.isActive) ?? years[0];
        if (active) setForm((s) => ({ ...s, academicYearId: active.id }));
      })
      .catch(() => {/* silently ignore if endpoint not available */});
  }, []);

  function set<K extends keyof typeof form>(k: K, v: string) { setForm((s) => ({ ...s, [k]: v })); }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api('/education/registrations', { method: 'POST', body: JSON.stringify(form) });
      toast.success('Pendaftaran berhasil. Tim kami akan menghubungi Anda.');
    } catch {
      toast.error('Gagal mendaftar');
    } finally { setLoading(false); }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-2 font-display text-4xl font-bold">Pendaftaran Murid Baru TPA</h1>
      <p className="mb-8 text-zinc-500">Lengkapi formulir di bawah ini.</p>
      <Card>
        <CardHeader><CardTitle>Data Calon Murid</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <Input placeholder="Nama lengkap calon murid" value={form.fullName} onChange={(e) => set('fullName', e.target.value)} required />
            <Input placeholder="Nama panggilan" value={form.nickname} onChange={(e) => set('nickname', e.target.value)} />
            <Input type="date" value={form.birthDate} onChange={(e) => set('birthDate', e.target.value)} required />
            <select value={form.gender} onChange={(e) => set('gender', e.target.value)} className="h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 dark:border-zinc-700 dark:bg-zinc-900">
              <option value="L">Laki-laki</option>
              <option value="P">Perempuan</option>
            </select>
            <Input placeholder="Alamat" value={form.address} onChange={(e) => set('address', e.target.value)} required />
            <hr />
            <Input placeholder="Nama orang tua / wali" value={form.parentName} onChange={(e) => set('parentName', e.target.value)} required />
            <Input placeholder="Nomor WA orang tua" value={form.parentPhone} onChange={(e) => set('parentPhone', e.target.value)} required />
            <Input placeholder="Email orang tua (opsional)" type="email" value={form.parentEmail} onChange={(e) => set('parentEmail', e.target.value)} />
            {academicYears.length > 0 ? (
              <select
                value={form.academicYearId}
                onChange={(e) => set('academicYearId', e.target.value)}
                required
                className="h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 dark:border-zinc-700 dark:bg-zinc-900"
              >
                <option value="">Pilih Tahun Ajaran</option>
                {academicYears.map((y) => (
                  <option key={y.id} value={y.id}>
                    {y.name}{y.isActive ? ' (Aktif)' : ''}
                  </option>
                ))}
              </select>
            ) : (
              <Input
                placeholder="Tahun Ajaran"
                value={form.academicYearId}
                onChange={(e) => set('academicYearId', e.target.value)}
                required
              />
            )}
            <Button type="submit" className="w-full" size="lg" loading={loading}>Daftar</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

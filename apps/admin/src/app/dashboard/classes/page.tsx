'use client';

import { useEffect, useState } from 'react';
import { Button, toast } from '@cahaya/ui';
import { apiAdmin } from '@/lib/api';
import { Plus, Trash2 } from 'lucide-react';

interface Class {
  id: string;
  name: string;
  level: string;
  teacherName?: string;
  schedule?: string;
  capacity?: number;
  _count?: { students: number };
}

export default function ClassesPage() {
  const [items, setItems] = useState<Class[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', level: 'IQRO', teacherName: '', schedule: '', capacity: '20' });
  const [saving, setSaving] = useState(false);

  async function load() {
    try {
      const data = await apiAdmin<{ items: Class[] }>('/education/classes?limit=50');
      setItems(data.items ?? []);
    } catch {
      toast.error('Gagal memuat kelas');
    } finally {
      setLoading(false);
    }
  }

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await apiAdmin('/education/classes', { method: 'POST', body: JSON.stringify({ ...form, capacity: Number(form.capacity) }) });
      toast.success('Kelas dibuat');
      setShowForm(false);
      setForm({ name: '', level: 'IQRO', teacherName: '', schedule: '', capacity: '20' });
      load();
    } catch {
      toast.error('Gagal membuat kelas');
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!confirm('Hapus kelas ini?')) return;
    try {
      await apiAdmin(`/education/classes/${id}`, { method: 'DELETE' });
      toast.success('Kelas dihapus');
      load();
    } catch {
      toast.error('Gagal menghapus');
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Kelas TPA</h1>
          <p className="text-sm text-zinc-500">Kelola kelas dan tingkatan di TPA.</p>
        </div>
        <Button onClick={() => setShowForm(true)}><Plus className="mr-2 h-4 w-4" />Tambah Kelas</Button>
      </div>

      {showForm && (
        <div className="mb-6 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 font-semibold">Kelas Baru</h2>
          <form onSubmit={create} className="grid gap-3 sm:grid-cols-2">
            <input placeholder="Nama kelas (e.g. Iqro 1A)" value={form.name} onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))} required className="h-10 rounded-xl border border-zinc-300 px-3 text-sm dark:border-zinc-700 dark:bg-zinc-800" />
            <select value={form.level} onChange={(e) => setForm((s) => ({ ...s, level: e.target.value }))} className="h-10 rounded-xl border border-zinc-300 px-3 text-sm dark:border-zinc-700 dark:bg-zinc-800">
              <option value="IQRO">Iqro / Pemula</option>
              <option value="TAHSIN">Tahsin / Menengah</option>
              <option value="TAHFIDZ">Tahfidz / Lanjutan</option>
            </select>
            <input placeholder="Nama pengajar" value={form.teacherName} onChange={(e) => setForm((s) => ({ ...s, teacherName: e.target.value }))} className="h-10 rounded-xl border border-zinc-300 px-3 text-sm dark:border-zinc-700 dark:bg-zinc-800" />
            <input placeholder="Jadwal (e.g. Senin-Jumat 15.30)" value={form.schedule} onChange={(e) => setForm((s) => ({ ...s, schedule: e.target.value }))} className="h-10 rounded-xl border border-zinc-300 px-3 text-sm dark:border-zinc-700 dark:bg-zinc-800" />
            <input type="number" placeholder="Kapasitas" value={form.capacity} onChange={(e) => setForm((s) => ({ ...s, capacity: e.target.value }))} className="h-10 rounded-xl border border-zinc-300 px-3 text-sm dark:border-zinc-700 dark:bg-zinc-800" />
            <div className="flex gap-2">
              <Button type="submit" loading={saving}>Simpan</Button>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Batal</Button>
            </div>
          </form>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <p className="col-span-3 text-center text-sm text-zinc-500">Memuat...</p>
        ) : items.length === 0 ? (
          <p className="col-span-3 text-center text-sm text-zinc-500">Belum ada kelas.</p>
        ) : items.map((c) => (
          <div key={c.id} className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold">{c.name}</p>
                <span className="mt-1 inline-block rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">{c.level}</span>
              </div>
              <button onClick={() => remove(c.id)} className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            {c.teacherName && <p className="mt-2 text-sm text-zinc-500">Pengajar: {c.teacherName}</p>}
            {c.schedule && <p className="text-sm text-zinc-500">Jadwal: {c.schedule}</p>}
            <p className="mt-1 text-sm text-zinc-500">Murid: {c._count?.students ?? 0} / {c.capacity ?? '∞'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

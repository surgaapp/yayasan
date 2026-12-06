'use client';

import { useEffect, useState } from 'react';
import { Button, toast } from '@cahaya/ui';
import { apiAdmin } from '@/lib/api';
import { Plus, Trash2 } from 'lucide-react';

interface Gallery {
  id: string;
  title: string;
  slug: string;
  type: string;
  _count?: { items: number };
}

export default function GalleriesPage() {
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', slug: '', type: 'PHOTO', description: '' });
  const [saving, setSaving] = useState(false);

  async function load() {
    try {
      const data = await apiAdmin<Gallery[]>('/cms/galleries?limit=50');
      setGalleries(Array.isArray(data) ? data : []);
    } catch {
      toast.error('Gagal memuat galeri');
    } finally {
      setLoading(false);
    }
  }

  async function remove(id: string) {
    if (!confirm('Hapus galeri ini?')) return;
    try {
      await apiAdmin(`/cms/galleries/${id}`, { method: 'DELETE' });
      toast.success('Galeri dihapus');
      load();
    } catch {
      toast.error('Gagal menghapus');
    }
  }

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await apiAdmin('/cms/galleries', { method: 'POST', body: JSON.stringify(form) });
      toast.success('Galeri dibuat');
      setShowForm(false);
      setForm({ title: '', slug: '', type: 'PHOTO', description: '' });
      load();
    } catch {
      toast.error('Gagal membuat galeri');
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Galeri</h1>
          <p className="text-sm text-zinc-500">Kelola album foto dan video.</p>
        </div>
        <Button onClick={() => setShowForm(true)}><Plus className="mr-2 h-4 w-4" />Album Baru</Button>
      </div>

      {showForm && (
        <div className="mb-6 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 font-semibold">Album Baru</h2>
          <form onSubmit={create} className="grid gap-3 sm:grid-cols-2">
            <input placeholder="Judul" value={form.title} onChange={(e) => { setForm((s) => ({ ...s, title: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') })); }} required className="h-10 rounded-xl border border-zinc-300 px-3 text-sm dark:border-zinc-700 dark:bg-zinc-800" />
            <input placeholder="Slug" value={form.slug} onChange={(e) => setForm((s) => ({ ...s, slug: e.target.value }))} required className="h-10 rounded-xl border border-zinc-300 px-3 text-sm dark:border-zinc-700 dark:bg-zinc-800" />
            <select value={form.type} onChange={(e) => setForm((s) => ({ ...s, type: e.target.value }))} className="h-10 rounded-xl border border-zinc-300 px-3 text-sm dark:border-zinc-700 dark:bg-zinc-800">
              <option value="PHOTO">Foto</option>
              <option value="VIDEO">Video</option>
              <option value="MIXED">Campuran</option>
            </select>
            <input placeholder="Deskripsi (opsional)" value={form.description} onChange={(e) => setForm((s) => ({ ...s, description: e.target.value }))} className="h-10 rounded-xl border border-zinc-300 px-3 text-sm dark:border-zinc-700 dark:bg-zinc-800" />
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
        ) : galleries.length === 0 ? (
          <p className="col-span-3 text-center text-sm text-zinc-500">Belum ada galeri.</p>
        ) : galleries.map((g) => (
          <div key={g.id} className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <div>
              <p className="font-semibold">{g.title}</p>
              <p className="mt-0.5 text-xs text-zinc-500">{g.type} · {g._count?.items ?? 0} item</p>
            </div>
            <button onClick={() => remove(g.id)} className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { Button, toast } from '@cahaya/ui';
import { apiAdmin } from '@/lib/api';
import { Plus, Trash2, Calendar } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  description?: string;
  location?: string;
  startAt: string;
  endAt?: string;
  status: string;
}

export default function EventsPage() {
  const [items, setItems] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', location: '', startAt: '', endAt: '' });
  const [saving, setSaving] = useState(false);

  async function load() {
    try {
      const data = await apiAdmin<{ items: Event[] }>('/events?limit=50');
      setItems(data.items ?? []);
    } catch {
      toast.error('Gagal memuat event');
    } finally {
      setLoading(false);
    }
  }

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await apiAdmin('/events', { method: 'POST', body: JSON.stringify(form) });
      toast.success('Event dibuat');
      setShowForm(false);
      setForm({ title: '', description: '', location: '', startAt: '', endAt: '' });
      load();
    } catch {
      toast.error('Gagal membuat event');
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!confirm('Hapus event ini?')) return;
    try {
      await apiAdmin(`/events/${id}`, { method: 'DELETE' });
      toast.success('Event dihapus');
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
          <h1 className="text-2xl font-bold">Event &amp; Kegiatan</h1>
          <p className="text-sm text-zinc-500">Jadwalkan kegiatan yayasan.</p>
        </div>
        <Button onClick={() => setShowForm(true)}><Plus className="mr-2 h-4 w-4" />Tambah Event</Button>
      </div>

      {showForm && (
        <div className="mb-6 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 font-semibold">Event Baru</h2>
          <form onSubmit={create} className="space-y-3">
            <input placeholder="Judul event" value={form.title} onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))} required className="h-10 w-full rounded-xl border border-zinc-300 px-3 text-sm dark:border-zinc-700 dark:bg-zinc-800" />
            <textarea placeholder="Deskripsi (opsional)" value={form.description} onChange={(e) => setForm((s) => ({ ...s, description: e.target.value }))} rows={2} className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800" />
            <input placeholder="Lokasi" value={form.location} onChange={(e) => setForm((s) => ({ ...s, location: e.target.value }))} className="h-10 w-full rounded-xl border border-zinc-300 px-3 text-sm dark:border-zinc-700 dark:bg-zinc-800" />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs text-zinc-500">Mulai *</label>
                <input type="datetime-local" value={form.startAt} onChange={(e) => setForm((s) => ({ ...s, startAt: e.target.value }))} required className="h-10 w-full rounded-xl border border-zinc-300 px-3 text-sm dark:border-zinc-700 dark:bg-zinc-800" />
              </div>
              <div>
                <label className="mb-1 block text-xs text-zinc-500">Selesai</label>
                <input type="datetime-local" value={form.endAt} onChange={(e) => setForm((s) => ({ ...s, endAt: e.target.value }))} className="h-10 w-full rounded-xl border border-zinc-300 px-3 text-sm dark:border-zinc-700 dark:bg-zinc-800" />
              </div>
            </div>
            <div className="flex gap-2">
              <Button type="submit" loading={saving}>Simpan</Button>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Batal</Button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-3">
        {loading ? (
          <p className="text-center text-sm text-zinc-500">Memuat...</p>
        ) : items.length === 0 ? (
          <p className="text-center text-sm text-zinc-500">Belum ada event.</p>
        ) : items.map((ev) => (
          <div key={ev.id} className="flex items-start justify-between rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brand-600/10 text-brand-600">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold">{ev.title}</p>
                {ev.location && <p className="text-sm text-zinc-500">{ev.location}</p>}
                <p className="mt-1 text-xs text-zinc-400">
                  {new Date(ev.startAt).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' })}
                  {ev.endAt ? ` – ${new Date(ev.endAt).toLocaleString('id-ID', { timeStyle: 'short' })}` : ''}
                </p>
              </div>
            </div>
            <button onClick={() => remove(ev.id)} className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

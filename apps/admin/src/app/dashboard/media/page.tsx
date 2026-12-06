'use client';

import { useEffect, useRef, useState } from 'react';
import { Button, toast } from '@cahaya/ui';
import { apiAdmin } from '@/lib/api';
import { Upload, Trash2, Copy } from 'lucide-react';

interface Media {
  id: string;
  url: string;
  filename: string;
  type: string;
  size: number;
  createdAt: string;
}

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

function formatBytes(bytes: number) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1024 / 1024).toFixed(1) + ' MB';
}

export default function MediaPage() {
  const [items, setItems] = useState<Media[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function load() {
    try {
      const data = await apiAdmin<Media[]>('/cms/media');
      setItems(Array.isArray(data) ? data : []);
    } catch {
      toast.error('Gagal memuat media');
    } finally {
      setLoading(false);
    }
  }

  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append('file', file);
        const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
        const res = await fetch(`${API}/api/v1/cms/media/upload`, {
          method: 'POST',
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          body: fd,
        });
        if (!res.ok) throw new Error('Upload gagal');
      }
      toast.success(`${files.length} file berhasil diupload`);
      load();
    } catch {
      toast.error('Gagal mengupload file');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  async function remove(id: string) {
    if (!confirm('Hapus file ini?')) return;
    try {
      await apiAdmin(`/media/${id}`, { method: 'DELETE' });
      toast.success('File dihapus');
      load();
    } catch {
      toast.error('Gagal menghapus file');
    }
  }

  function copyUrl(url: string) {
    navigator.clipboard.writeText(url);
    toast.success('URL disalin');
  }

  useEffect(() => { load(); }, []);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Media Library</h1>
          <p className="text-sm text-zinc-500">Upload dan kelola file gambar, dokumen, dan video.</p>
        </div>
        <div>
          <input ref={inputRef} type="file" multiple accept="image/*,video/*,.pdf" onChange={upload} className="hidden" />
          <Button onClick={() => inputRef.current?.click()} loading={uploading}>
            <Upload className="mr-2 h-4 w-4" />{uploading ? 'Mengupload...' : 'Upload File'}
          </Button>
        </div>
      </div>

      {loading ? (
        <p className="text-center text-sm text-zinc-500">Memuat...</p>
      ) : items.length === 0 ? (
        <div
          onClick={() => inputRef.current?.click()}
          className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-zinc-300 bg-zinc-50 p-16 text-center transition-colors hover:border-brand-400 hover:bg-brand-50 dark:border-zinc-700 dark:bg-zinc-900"
        >
          <Upload className="mb-3 h-10 w-10 text-zinc-400" />
          <p className="font-medium text-zinc-500">Klik untuk upload file</p>
          <p className="mt-1 text-sm text-zinc-400">Gambar, video, atau PDF</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {items.map((m) => (
            <div key={m.id} className="group relative overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
              <div className="aspect-square bg-zinc-100 dark:bg-zinc-800">
                {m.type.startsWith('image/') ? (
                  <img src={m.url} alt={m.filename} className="h-full w-full object-cover" loading="lazy" />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-zinc-400">{m.type.split('/')[1]?.toUpperCase()}</div>
                )}
              </div>
              <div className="p-2">
                <p className="truncate text-xs font-medium">{m.filename}</p>
                <p className="text-xs text-zinc-400">{formatBytes(m.size)}</p>
              </div>
              <div className="absolute inset-0 flex items-center justify-center gap-1 bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                <button onClick={() => copyUrl(m.url)} className="rounded-lg bg-white/90 p-2 text-zinc-800 hover:bg-white" title="Salin URL">
                  <Copy className="h-4 w-4" />
                </button>
                <button onClick={() => remove(m.id)} className="rounded-lg bg-red-500/90 p-2 text-white hover:bg-red-600" title="Hapus">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

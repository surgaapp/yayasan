'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button, toast } from '@cahaya/ui';
import { apiAdmin } from '@/lib/api';
import { Plus, Pencil, Trash2, Eye } from 'lucide-react';

interface Post {
  id: string;
  title: string;
  slug: string;
  type: string;
  status: string;
  publishedAt?: string;
  author?: { fullName: string };
}

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const data = await apiAdmin<{ items: Post[] }>('/cms/posts?limit=50');
      setPosts(data.items ?? []);
    } catch {
      toast.error('Gagal memuat data');
    } finally {
      setLoading(false);
    }
  }

  async function remove(id: string) {
    if (!confirm('Hapus post ini?')) return;
    try {
      await apiAdmin(`/cms/posts/${id}`, { method: 'DELETE' });
      toast.success('Post dihapus');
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
          <h1 className="text-2xl font-bold">Posts &amp; Pages</h1>
          <p className="text-sm text-zinc-500">Kelola artikel, berita, dan halaman statis.</p>
        </div>
        <Link href="/dashboard/posts/new">
          <Button><Plus className="mr-2 h-4 w-4" />Buat Baru</Button>
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        {loading ? (
          <div className="p-8 text-center text-sm text-zinc-500">Memuat...</div>
        ) : posts.length === 0 ? (
          <div className="p-8 text-center text-sm text-zinc-500">Belum ada post.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950">
              <tr>
                <th className="px-4 py-3 text-left">Judul</th>
                <th className="px-4 py-3 text-left">Tipe</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Penulis</th>
                <th className="px-4 py-3 text-left">Tanggal</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {posts.map((p) => (
                <tr key={p.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                  <td className="px-4 py-3 font-medium">{p.title}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs dark:bg-zinc-800">{p.type}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${p.status === 'PUBLISHED' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-zinc-500">{p.author?.fullName ?? '-'}</td>
                  <td className="px-4 py-3 text-zinc-500">{p.publishedAt ? new Date(p.publishedAt).toLocaleDateString('id-ID') : '-'}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Link href={`/dashboard/posts/${p.id}`}>
                        <button className="rounded-lg p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-700"><Pencil className="h-4 w-4" /></button>
                      </Link>
                      <a href={`/berita/${p.slug}`} target="_blank" rel="noreferrer">
                        <button className="rounded-lg p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-700"><Eye className="h-4 w-4" /></button>
                      </a>
                      <button onClick={() => remove(p.id)} className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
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

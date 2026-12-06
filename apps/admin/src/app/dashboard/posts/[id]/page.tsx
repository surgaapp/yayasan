'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card, CardContent, CardHeader, CardTitle, Input, toast } from '@cahaya/ui';
import { apiAdmin } from '@/lib/api';
import { ArrowLeft } from 'lucide-react';

export default function PostFormPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [id, setId] = useState<string>('');
  const [form, setForm] = useState({ title: '', slug: '', excerpt: '', content: '', type: 'POST', status: 'DRAFT' });
  const [loading, setLoading] = useState(false);

  function set<K extends keyof typeof form>(k: K, v: string) { setForm((s) => ({ ...s, [k]: v })); }

  useEffect(() => {
    params.then(({ id: paramId }) => {
      setId(paramId);
      if (paramId !== 'new') {
        apiAdmin<typeof form & { id: string }>(`/cms/posts/${paramId}`)
          .then((data) => setForm({ title: data.title, slug: data.slug, excerpt: data.excerpt ?? '', content: data.content ?? '', type: data.type, status: data.status }))
          .catch(() => toast.error('Gagal memuat post'));
      }
    });
  }, [params]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (id === 'new') {
        await apiAdmin('/cms/posts', { method: 'POST', body: JSON.stringify({ ...form, publishedAt: form.status === 'PUBLISHED' ? new Date() : undefined }) });
        toast.success('Post dibuat');
      } else {
        await apiAdmin(`/cms/posts/${id}`, { method: 'PATCH', body: JSON.stringify(form) });
        toast.success('Post diperbarui');
      }
      router.push('/dashboard/posts');
    } catch {
      toast.error('Gagal menyimpan');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button onClick={() => router.push('/dashboard/posts')} className="mb-6 flex items-center gap-2 text-sm text-zinc-500 hover:text-brand-600">
        <ArrowLeft className="h-4 w-4" /> Kembali
      </button>
      <h1 className="mb-6 text-2xl font-bold">{id === 'new' ? 'Buat Post Baru' : 'Edit Post'}</h1>
      <Card>
        <CardHeader><CardTitle>Detail Post</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <Input placeholder="Judul" value={form.title} onChange={(e) => { set('title', e.target.value); if (id === 'new') set('slug', e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')); }} required />
            <Input placeholder="Slug (url-friendly)" value={form.slug} onChange={(e) => set('slug', e.target.value)} required />
            <Input placeholder="Ringkasan (excerpt)" value={form.excerpt} onChange={(e) => set('excerpt', e.target.value)} />
            <div className="grid grid-cols-2 gap-4">
              <select value={form.type} onChange={(e) => set('type', e.target.value)} className="h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm dark:border-zinc-700 dark:bg-zinc-900">
                <option value="POST">Artikel/Berita</option>
                <option value="PAGE">Halaman</option>
                <option value="ANNOUNCEMENT">Pengumuman</option>
              </select>
              <select value={form.status} onChange={(e) => set('status', e.target.value)} className="h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm dark:border-zinc-700 dark:bg-zinc-900">
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
            <textarea
              placeholder="Konten (mendukung HTML/Markdown)"
              value={form.content}
              onChange={(e) => set('content', e.target.value)}
              rows={12}
              className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm font-mono dark:border-zinc-700 dark:bg-zinc-900"
            />
            <Button type="submit" loading={loading}>Simpan</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

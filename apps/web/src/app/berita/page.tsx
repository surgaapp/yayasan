import Link from 'next/link';
import { api } from '@/lib/api';

interface PostList {
  items: { id: string; slug: string; title: string; excerpt?: string; coverImage?: string; publishedAt?: string }[];
}

export const metadata = { title: 'Berita & Artikel' };

export default async function BeritaPage() {
  const data = await api<PostList>('/cms/posts?status=PUBLISHED&type=POST').catch(() => ({ items: [] }));
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="mb-8 font-display text-4xl font-bold">Berita &amp; Artikel</h1>
      {data.items.length === 0 ? (
        <p className="text-zinc-500">Belum ada artikel.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {data.items.map((p) => (
            <Link key={p.id} href={`/berita/${p.slug}`} className="group">
              <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                {p.coverImage && (
                  <div className="aspect-video bg-zinc-100 dark:bg-zinc-800" style={{ backgroundImage: `url(${p.coverImage})`, backgroundSize: 'cover' }} />
                )}
                <div className="p-5">
                  <h2 className="line-clamp-2 font-semibold group-hover:text-brand-600">{p.title}</h2>
                  {p.excerpt && <p className="mt-2 line-clamp-3 text-sm text-zinc-500">{p.excerpt}</p>}
                </div>
              </article>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

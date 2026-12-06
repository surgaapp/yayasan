import Link from 'next/link';
import { notFound } from 'next/navigation';
import { api } from '@/lib/api';
import { ArrowLeft, CalendarDays } from 'lucide-react';

interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  content: string;
  coverImage?: string;
  publishedAt?: string;
  author?: { name: string };
  tags?: string[];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await api<Post>(`/cms/posts/${slug}`).catch(() => null);
  if (!post) return { title: 'Artikel Tidak Ditemukan' };
  return { title: `${post.title} – Berita Cahaya Addaroin`, description: post.excerpt };
}

export default async function BeritaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await api<Post>(`/cms/posts/${slug}`).catch(() => null);

  if (!post) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link
        href="/berita"
        className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-brand-600"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali ke Berita
      </Link>

      {post.coverImage && (
        <div
          className="mb-8 aspect-video w-full rounded-2xl bg-zinc-100 dark:bg-zinc-800"
          style={{ backgroundImage: `url(${post.coverImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
      )}

      <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-500">
        {post.publishedAt && (
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4" />
            {new Date(post.publishedAt).toLocaleDateString('id-ID', {
              day: 'numeric', month: 'long', year: 'numeric',
            })}
          </span>
        )}
        {post.author && <span>Oleh <strong className="text-zinc-700 dark:text-zinc-300">{post.author.name}</strong></span>}
      </div>

      <h1 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">{post.title}</h1>

      {post.excerpt && (
        <p className="mt-4 text-lg text-zinc-500 leading-relaxed">{post.excerpt}</p>
      )}

      {post.tags && post.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-brand-600/10 px-3 py-1 text-xs font-medium text-brand-700 dark:text-brand-400">
              {tag}
            </span>
          ))}
        </div>
      )}

      <hr className="my-8 border-zinc-200 dark:border-zinc-800" />

      <div
        className="prose prose-zinc max-w-none dark:prose-invert prose-headings:font-display prose-a:text-brand-600 hover:prose-a:text-brand-700"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </div>
  );
}

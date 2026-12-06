import Link from 'next/link';
import { notFound } from 'next/navigation';
import { api } from '@/lib/api';
import { ArrowLeft, Images } from 'lucide-react';

interface GalleryItem {
  id: string;
  media: { url: string; type: string; caption?: string };
}

interface Gallery {
  id: string;
  slug: string;
  title: string;
  description?: string;
  type: string;
  items: GalleryItem[];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const gallery = await api<Gallery>(`/cms/galleries/${slug}`).catch(() => null);
  if (!gallery) return { title: 'Galeri Tidak Ditemukan' };
  return { title: `${gallery.title} – Galeri Cahaya Addaroin`, description: gallery.description };
}

export default async function GaleriDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const gallery = await api<Gallery>(`/cms/galleries/${slug}`).catch(() => null);

  if (!gallery) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <Link
        href="/galeri"
        className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-brand-600"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali ke Galeri
      </Link>

      <div className="mb-8 flex items-start gap-4">
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brand-600/10 text-brand-600">
          <Images className="h-6 w-6" />
        </div>
        <div>
          <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
            {gallery.type}
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold md:text-4xl">{gallery.title}</h1>
          {gallery.description && (
            <p className="mt-2 text-zinc-500">{gallery.description}</p>
          )}
        </div>
      </div>

      {gallery.items.length === 0 ? (
        <p className="text-zinc-500">Belum ada foto dalam galeri ini.</p>
      ) : (
        <div className="columns-1 gap-4 sm:columns-2 md:columns-3 lg:columns-4">
          {gallery.items.map((item) => (
            <div key={item.id} className="mb-4 break-inside-avoid">
              {item.media.type === 'VIDEO' ? (
                <video
                  src={item.media.url}
                  controls
                  className="w-full rounded-2xl bg-zinc-100 dark:bg-zinc-800"
                />
              ) : (
                <div className="group relative overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800">
                  <img
                    src={item.media.url}
                    alt={item.media.caption ?? gallery.title}
                    className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  {item.media.caption && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                      <p className="text-xs text-white">{item.media.caption}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

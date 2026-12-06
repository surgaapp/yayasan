import { api } from '@/lib/api';

interface Gallery {
  id: string;
  slug: string;
  title: string;
  description?: string;
  type: string;
  items: { id: string; media: { url: string; type: string } }[];
}

export const metadata = { title: 'Galeri' };

export default async function GaleriPage() {
  const items = await api<Gallery[]>('/cms/galleries').catch(() => []);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="mb-8 font-display text-4xl font-bold">Galeri</h1>
      {items.length === 0 ? (
        <p className="text-zinc-500">Belum ada galeri.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((g) => {
            const cover = g.items[0]?.media.url;
            return (
              <a key={g.id} href={`/galeri/${g.slug}`} className="group overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <div className="aspect-square bg-zinc-100 dark:bg-zinc-900" style={{ backgroundImage: cover ? `url(${cover})` : undefined, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div className="p-4">
                  <h3 className="font-semibold group-hover:text-brand-600">{g.title}</h3>
                  <p className="text-xs text-zinc-500">{g.type}</p>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}

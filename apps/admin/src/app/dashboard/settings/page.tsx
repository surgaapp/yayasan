'use client';

import { useEffect, useState } from 'react';
import { Button, Input, toast } from '@cahaya/ui';
import { apiAdmin } from '@/lib/api';
import { Save } from 'lucide-react';

interface Setting { key: string; value: unknown }

const SITE_FIELDS: { key: string; label: string; type?: string }[] = [
  { key: 'site.name', label: 'Nama Yayasan' },
  { key: 'site.tagline', label: 'Tagline' },
  { key: 'site.description', label: 'Deskripsi' },
  { key: 'site.email', label: 'Email', type: 'email' },
  { key: 'site.phone', label: 'Nomor Telepon' },
  { key: 'site.address', label: 'Alamat' },
];

const SOCIAL_FIELDS: { key: string; label: string }[] = [
  { key: 'social.facebook', label: 'Facebook URL' },
  { key: 'social.instagram', label: 'Instagram URL' },
  { key: 'social.youtube', label: 'YouTube URL' },
  { key: 'social.tiktok', label: 'TikTok URL' },
];

const SEO_FIELDS: { key: string; label: string; hint?: string }[] = [
  { key: 'seo.title', label: 'Template Judul', hint: 'Gunakan %s sebagai placeholder judul halaman, mis: %s | Cahaya Addaroin' },
  { key: 'seo.ogImage', label: 'URL Gambar Open Graph', hint: 'Gambar default saat dibagikan di media sosial (rasio 1.91:1, min 1200×630px)' },
  { key: 'seo.googleAnalytics', label: 'Google Analytics ID', hint: 'Format: G-XXXXXXXXXX' },
  { key: 'seo.googleTagManager', label: 'Google Tag Manager ID', hint: 'Format: GTM-XXXXXXX' },
];

const SEO_TEXTAREA_FIELDS: { key: string; label: string; hint?: string; rows?: number }[] = [
  { key: 'seo.description', label: 'Meta Description Default', hint: 'Deskripsi default saat halaman tidak memiliki deskripsi khusus (maks 160 karakter)', rows: 3 },
  { key: 'seo.keywords', label: 'Meta Keywords', hint: 'Pisahkan dengan koma, mis: yayasan islam, pesantren, tahfidz', rows: 2 },
  { key: 'seo.robots', label: 'Robots Meta', hint: 'mis: index, follow', rows: 1 },
];

const textareaClass =
  'w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 resize-none';

export default function SettingsPage() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function load() {
    try {
      const data = await apiAdmin<Setting[]>('/settings');
      const map: Record<string, string> = {};
      for (const s of data) {
        if (typeof s.value === 'string') map[s.key] = s.value;
      }
      setValues(map);
    } catch {
      toast.error('Gagal memuat pengaturan');
    } finally {
      setLoading(false);
    }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await apiAdmin('/settings', {
        method: 'PUT',
        body: JSON.stringify({
          settings: Object.entries(values).map(([key, value]) => ({ key, value })),
        }),
      });
      toast.success('Pengaturan disimpan');
    } catch {
      toast.error('Gagal menyimpan');
    } finally {
      setSaving(false);
    }
  }

  function set(key: string, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  useEffect(() => { load(); }, []);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Pengaturan</h1>
        <p className="text-sm text-zinc-500">Konfigurasi umum situs yayasan.</p>
      </div>

      {loading ? (
        <p className="text-sm text-zinc-500">Memuat...</p>
      ) : (
        <form onSubmit={save}>
          <div className="space-y-6">
            {/* Informasi Situs */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <h2 className="mb-4 font-semibold">Informasi Situs</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {SITE_FIELDS.map((f) => (
                  <div key={f.key}>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">{f.label}</label>
                    <Input
                      type={f.type ?? 'text'}
                      value={values[f.key] ?? ''}
                      onChange={(e) => set(f.key, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Media Sosial */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <h2 className="mb-4 font-semibold">Media Sosial</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {SOCIAL_FIELDS.map((f) => (
                  <div key={f.key}>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">{f.label}</label>
                    <Input
                      value={values[f.key] ?? ''}
                      onChange={(e) => set(f.key, e.target.value)}
                      placeholder="https://..."
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* SEO */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-4">
                <h2 className="font-semibold">Pengaturan SEO</h2>
                <p className="mt-0.5 text-xs text-zinc-500">Meta tag dan konfigurasi mesin pencari untuk situs utama.</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {SEO_FIELDS.map((f) => (
                  <div key={f.key} className={f.key === 'seo.title' ? 'sm:col-span-2' : ''}>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">{f.label}</label>
                    <Input
                      value={values[f.key] ?? ''}
                      onChange={(e) => set(f.key, e.target.value)}
                      placeholder={f.key === 'seo.title' ? '%s | Cahaya Addaroin' : undefined}
                    />
                    {f.hint && <p className="mt-1 text-xs text-zinc-400">{f.hint}</p>}
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {SEO_TEXTAREA_FIELDS.map((f) => (
                  <div key={f.key} className={f.key !== 'seo.robots' ? 'sm:col-span-2' : ''}>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-600 dark:text-zinc-400">{f.label}</label>
                    <textarea
                      rows={f.rows ?? 3}
                      className={textareaClass}
                      value={values[f.key] ?? ''}
                      onChange={(e) => set(f.key, e.target.value)}
                    />
                    {f.hint && <p className="mt-1 text-xs text-zinc-400">{f.hint}</p>}
                  </div>
                ))}
              </div>
            </div>

            <Button type="submit" loading={saving} size="lg">
              <Save className="mr-2 h-4 w-4" /> Simpan Pengaturan
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

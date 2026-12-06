'use client';

import { useState } from 'react';
import { Button, Card, CardContent, CardHeader, CardTitle, Input, toast } from '@cahaya/ui';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { api } from '@/lib/api';

const info = [
  {
    icon: MapPin,
    label: 'Alamat',
    value: 'Jl. Cahaya Addaroin No. 1, Indonesia',
  },
  {
    icon: Phone,
    label: 'WhatsApp',
    value: '+62 812-0000-0000',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@cahayaaddaroin.or.id',
  },
  {
    icon: Clock,
    label: 'Jam Layanan',
    value: 'Senin – Jumat, 08.00 – 16.00 WIB',
  },
];

export default function KontakPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  function set<K extends keyof typeof form>(k: K, v: string) {
    setForm((s) => ({ ...s, [k]: v }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api('/contact', { method: 'POST', body: JSON.stringify(form) });
      toast.success('Pesan Anda berhasil dikirim. Kami akan segera menghubungi Anda.');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      toast.error('Gagal mengirim pesan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
            Hubungi Kami
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">Kontak</h1>
          <p className="mt-4 text-lg text-brand-50/90">
            Ada pertanyaan atau ingin berkolaborasi? Kami siap membantu.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Info */}
          <div>
            <h2 className="font-display text-2xl font-bold">Informasi Kontak</h2>
            <p className="mt-2 text-zinc-500">Jangan ragu untuk menghubungi kami.</p>
            <div className="mt-8 space-y-6">
              {info.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand-600/10 text-brand-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">{item.label}</p>
                      <p className="mt-0.5 text-zinc-700 dark:text-zinc-300">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <Card>
            <CardHeader>
              <CardTitle>Kirim Pesan</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={submit} className="space-y-4">
                <Input
                  placeholder="Nama lengkap"
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  required
                />
                <Input
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  required
                />
                <Input
                  placeholder="Nomor WhatsApp"
                  value={form.phone}
                  onChange={(e) => set('phone', e.target.value)}
                />
                <Input
                  placeholder="Subjek"
                  value={form.subject}
                  onChange={(e) => set('subject', e.target.value)}
                  required
                />
                <textarea
                  placeholder="Pesan Anda..."
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                  required
                  rows={5}
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-500 dark:border-zinc-700 dark:bg-zinc-900"
                />
                <Button type="submit" className="w-full" size="lg" loading={loading}>
                  Kirim Pesan
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}

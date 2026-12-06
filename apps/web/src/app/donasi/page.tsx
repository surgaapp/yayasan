'use client';

import { useState } from 'react';
import { Button, Card, CardContent, CardHeader, CardTitle, Input, toast } from '@cahaya/ui';
import { api } from '@/lib/api';

const PRESETS = [50_000, 100_000, 250_000, 500_000, 1_000_000];

export default function DonasiPage() {
  const [amount, setAmount] = useState(100_000);
  const [donorName, setDonorName] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'MIDTRANS' | 'XENDIT' | 'DUITKU' | 'MANUAL_TRANSFER'>('MIDTRANS');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api<{ donation: { invoiceNumber: string }; paymentUrl?: string }>(
        '/donations',
        {
          method: 'POST',
          body: JSON.stringify({ donorName, donorPhone, donorEmail, amount, paymentMethod, message }),
        },
      );
      if (res.paymentUrl) {
        window.location.href = res.paymentUrl;
      } else {
        toast.success(`Donasi tercatat. Invoice: ${res.donation.invoiceNumber}. Silakan transfer manual & upload bukti.`);
      }
    } catch (err) {
      toast.error('Gagal membuat donasi');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-2 font-display text-4xl font-bold">Donasi</h1>
      <p className="mb-8 text-zinc-500">Setiap rupiah Anda berarti bagi mereka yang membutuhkan.</p>

      <Card>
        <CardHeader><CardTitle>Form Donasi</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium">Nominal</label>
              <div className="mb-3 flex flex-wrap gap-2">
                {PRESETS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setAmount(p)}
                    className={`rounded-xl border px-4 py-2 text-sm ${
                      amount === p ? 'border-brand-600 bg-brand-50 text-brand-700 dark:bg-brand-950' : 'border-zinc-300 dark:border-zinc-700'
                    }`}
                  >
                    Rp {p.toLocaleString('id-ID')}
                  </button>
                ))}
              </div>
              <Input type="number" min={1000} value={amount} onChange={(e) => setAmount(Number(e.target.value))} required />
            </div>

            <Input placeholder="Nama Anda" value={donorName} onChange={(e) => setDonorName(e.target.value)} required />
            <Input placeholder="Nomor HP / WhatsApp" value={donorPhone} onChange={(e) => setDonorPhone(e.target.value)} required />
            <Input placeholder="Email (opsional)" type="email" value={donorEmail} onChange={(e) => setDonorEmail(e.target.value)} />

            <div>
              <label className="mb-2 block text-sm font-medium">Metode Pembayaran</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as typeof paymentMethod)}
                className="h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 dark:border-zinc-700 dark:bg-zinc-900"
              >
                <option value="MIDTRANS">Midtrans (VA / QRIS / E-wallet)</option>
                <option value="XENDIT">Xendit</option>
                <option value="DUITKU">Duitku</option>
                <option value="MANUAL_TRANSFER">Transfer Manual</option>
              </select>
            </div>

            <textarea
              placeholder="Doa / pesan (opsional)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-zinc-300 bg-white p-3 text-sm dark:border-zinc-700 dark:bg-zinc-900"
              rows={3}
            />

            <Button type="submit" className="w-full" size="lg" loading={loading}>
              Lanjutkan Donasi
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

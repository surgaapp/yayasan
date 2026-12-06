'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card, CardContent, Input, toast } from '@cahaya/ui';

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

export default function PortalLogin() {
  const r = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      r.push('/app');
    } catch {
      toast.error('Login gagal');
    } finally { setLoading(false); }
  }

  return (
    <div className="safe-top mx-auto flex min-h-screen max-w-md flex-col bg-gradient-to-b from-brand-700 to-brand-600 px-6 pt-12 text-white">
      <div className="mb-8">
        <div className="text-3xl font-bold">Cahaya Addaroin</div>
        <div className="opacity-80">Portal Jamaah, Wali Murid &amp; Donatur</div>
      </div>
      <Card className="mt-auto rounded-3xl">
        <CardContent className="p-6">
          <h1 className="mb-1 text-xl font-bold text-zinc-900 dark:text-zinc-100">Masuk</h1>
          <p className="mb-5 text-sm text-zinc-500">Gunakan email atau nomor HP Anda.</p>
          <form onSubmit={submit} className="space-y-4">
            <Input placeholder="Email atau Nomor HP" value={identifier} onChange={(e) => setIdentifier(e.target.value)} required />
            <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <Button type="submit" size="lg" className="w-full" loading={loading}>Masuk</Button>
            <p className="text-center text-sm text-zinc-500">
              Belum punya akun? <a href="/register" className="font-medium text-brand-600">Daftar</a>
            </p>
          </form>
        </CardContent>
      </Card>
      <div className="safe-bottom" />
    </div>
  );
}

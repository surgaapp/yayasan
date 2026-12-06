import type { Metadata } from 'next';
import { Toaster } from '@cahaya/ui';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Yayasan Cahaya Addaroin',
    template: '%s | Cahaya Addaroin',
  },
  description: 'Menebar Cahaya, Merajut Kebaikan — Yayasan sosial, pendidikan, dan keagamaan.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}

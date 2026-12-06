import { Toaster } from '@cahaya/ui';
import '@/styles/globals.css';

export const metadata = { title: 'Admin · Cahaya Addaroin' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>{children}<Toaster /></body>
    </html>
  );
}

import { Toaster } from '@cahaya/ui';
import '@/styles/globals.css';

export const metadata = {
  title: 'Portal · Cahaya Addaroin',
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'default' as const, title: 'Cahaya' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#2a724b',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="min-h-screen">
        {children}
        <Toaster />
      </body>
    </html>
  );
}

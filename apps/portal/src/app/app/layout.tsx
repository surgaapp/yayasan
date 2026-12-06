import { BottomNav } from '@/components/bottom-nav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto min-h-screen max-w-md bg-white pb-20 dark:bg-zinc-950">
      {children}
      <BottomNav />
    </div>
  );
}

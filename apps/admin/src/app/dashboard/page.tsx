import { Card, CardContent, CardHeader, CardTitle } from '@cahaya/ui';
import { HandHeart, Users, GraduationCap, BookOpen } from 'lucide-react';

const stats = [
  { label: 'Donasi Bulan Ini', value: 'Rp 0', icon: HandHeart, color: 'text-rose-500' },
  { label: 'Penerima Santunan', value: '0', icon: Users, color: 'text-amber-500' },
  { label: 'Murid TPA', value: '0', icon: GraduationCap, color: 'text-blue-500' },
  { label: 'Jamaah Aktif', value: '0', icon: BookOpen, color: 'text-emerald-500' },
];

export default function DashboardPage() {
  return (
    <div>
      <h1 className="mb-1 text-2xl font-bold">Dashboard</h1>
      <p className="mb-6 text-sm text-zinc-500">Ringkasan aktivitas yayasan.</p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-zinc-500">{s.label}</CardTitle>
                <Icon className={`h-5 w-5 ${s.color}`} />
              </CardHeader>
              <CardContent><div className="text-2xl font-bold">{s.value}</div></CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
